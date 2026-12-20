import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { DepreciationComponent } from '@feature/components/inv-eq/depreciation/depreciation.component';
import { PlanillaComponent } from '@feature/components/inv-eq/planilla/planilla.component';
import { UnsubscribeComponent } from '@feature/components/inv-eq/unsubscribe/unsubscribe.component';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { CreateComponent } from '../module/create.component';
import { EditComponent } from '../module/edit.component';
import { catchError, switchMap } from 'rxjs/operators';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { interval, Subscription, throwError } from 'rxjs';
import { IPaginateOutDTO } from '@shared/components/data-grid/component/interface';
import { IEquipment } from '@feature/components/inv-eq/interface/equipment.interface';

//PDFMake
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { TDocumentDefinitions } from 'pdfmake/interfaces';
import { UserDataService } from '@shared/services/user-data.service';
import { Router } from '@angular/router';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit, OnDestroy {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IInventaryEquipment>;

  data: IInventaryEquipment[] = [];
  public hasBlockedRows: boolean = false;

  private _resfreshSubscription!: Subscription;
  private readonly _intervalSeconds = 30000; // 30 seg

  constructor(
    public service: InventaryEquipmentService,
    private snackBarService: SnackBarService,
    private userDataService: UserDataService,
    public dialog: MatDialog,
    private router: Router,
  ) {
    this.userDataService.loadUserData();
  }

  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  ngOnInit(): void {
    console.log('Primer refresh inmediato en el onInit...');
    this.initAutomaticRefresh();

    // Refresh automático cada 30 segundos.
    this._resfreshSubscription = interval(this._intervalSeconds).subscribe(() =>
      this.initAutomaticRefresh(),
    );
  }

  ngOnDestroy(): void {
    console.log('Detener el refresco automático en el onDestroy...');
    this.stopAutomaticRefresh();
  }

  add(): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        panelClass: 'full-width-dialog',
        data: {
          createType: CrudDialogTypeEnum.CREATE,
        },
        // height: '1500px',
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        this.tabla.reloadData();
      });
  }

  darBaja(row: IEquipment): void {
    this.dialog
      .open(UnsubscribeComponent, {
        disableClose: true,
        panelClass: 'full-width-dialog',
        data: { id: row.id, obj: row },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        console.log(result);
        console.log(this.data);
      });
  }

  edit(id: string): void {
    this.dialog
      .open(EditComponent, {
        disableClose: true,
        panelClass: 'full-width-dialog',
        data: { createType: CrudDialogTypeEnum.EDIT, id: id },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        this.tabla.reloadData();
      });
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: 1,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .remove(ids)
            .pipe(
              catchError((error) => {
                this.snackBarService?.openSnackBar(
                  GlobalFormInputsMessage.DELETE_ERROR,
                  'error',
                );
                return throwError(error);
              }),
            )
            .subscribe(() => {
              this.tabla.reloadData();
              this.tabla.selection.clear();
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.DELETE_SUCCESSFUL,
              );
            });
        }
      });
  }

  planilla(row: any): void {
    this.dialog
      .open(PlanillaComponent, {
        disableClose: true,
        width: '2000px',
        data: { id: row.id, obj: row },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        console.log(result);
      });
  }

  depreciation(row: any): void {
    console.log('Abrir modal depreciación...');
    this.dialog
      .open(DepreciationComponent, {
        disableClose: true,
        width: '800px',
        data: {
          creaType: CrudDialogTypeEnum.CREATE,
          obj: row,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        console.log(result);
        console.log('Recargar datos de la tabla...');
        this.tabla.reloadData();
      });
  }

  exploitationList(row: any) {
    this.service.findOneById(row.id).subscribe((result) => {
      console.log('Equipo: ', result);
      if (result) {
        if (result.classifier.c32) {
          // Redirigir al componente C32Component
          this.router.navigate(['/exp/work-order-c32a/list'], {
            queryParams: {
              id: row.id,
              name: result.classifier.equipmentType.name,
            },
          });
        } else {
          // Redirigir al componente Roadmap
          this.router.navigate(['/exp/production-c33/list'], {
            queryParams: {
              id: row.id,
              name: result.classifier.equipmentType.name,
            },
          });
        }
      } else {
        this.snackBarService.openSnackBar(
          'Ocurrió un error al recuperar la información del equipo seleccionado.',
          'error',
          { duration: 5000 },
        );
      }
    });
  }

  isRowBlocked(row: IInventaryEquipment): boolean {
    if (row.isBlocked === true) {
      this.hasBlockedRows = true;
      return true;
    }
    return false;
  }

  print() {
    this.service
      .findAllForPrint()
      .subscribe((response: IPaginateOutDTO<IInventaryEquipment>) => {
        const data = response.items;
        const currentDate = new Date()
          .toLocaleDateString('es-ES')
          .replace(/\//g, '-'); // Obtener la fecha actual en formato DD-MM-YYYY
        // const filename = `Listado de inventario-${currentDate}.pdf`;

        const documentDefinition: TDocumentDefinitions = {
          pageOrientation: 'landscape', // Cambiar la orientación de la página
          pageSize: 'A3', // Cambiar el tamaño de la página a A3
          pageMargins: [10, 10, 10, 10], // Reducir los márgenes para más espacio
          content: [
            {
              columns: [
                {
                  text: [
                    { text: 'ai', color: 'red' },
                    'Quip|Sistema de Equipos',
                  ],
                  style: 'header',
                },
                {
                  text: `Fecha de impresión: ${currentDate}`,
                  style: 'header2',
                  alignment: 'right',
                },
              ],
            },
            {
              text: 'Listado de Inventario de Equipos',
              style: 'header',
              alignment: 'center',
            },
            {
              table: {
                headerRows: 1,
                widths: [
                  '10%',
                  '10%',
                  '10%',
                  '10%',
                  '10%',
                  '10%',
                  '8%',
                  '8%',
                  '8%',
                  '16%',
                ], // Ajustar tamaños de columna
                body: this.buildTableBody(data), // Llamar a la función para construir el cuerpo de la tabla
              },
              layout: {
                fillColor: (rowIndex: number) => {
                  return rowIndex === 0 ? '#f5f0f0' : null;
                },
                hLineWidth: () => 0,
                vLineWidth: () => 0,
              },
            },
          ],
          styles: {
            header: {
              fontSize: 18,
              bold: true,
              margin: [0, 0, 0, 25] as [number, number, number, number],
            },
            header2: {
              fontSize: 10,
            },
            tableHeader: {
              fontSize: 13,
              color: 'black',
            },
          },
          defaultStyle: {
            alignment: 'center',
          },
        };
        pdfMake.createPdf(documentDefinition).open();
      });
  }

  private buildTableBody(data: IInventaryEquipment[]): any[][] {
    const head = [
      { text: 'No. Inventario', style: 'tableHeader' },
      { text: 'Matrícula', style: 'tableHeader' },
      { text: 'Clasificador', style: 'tableHeader' },
      { text: 'Tipo de equipo', style: 'tableHeader' },
      { text: 'Marca', style: 'tableHeader' },
      { text: 'Modelo', style: 'tableHeader' },
      { text: 'No. Serie', style: 'tableHeader' },
      { text: 'S. Actual', style: 'tableHeader' },
      { text: 'Estado', style: 'tableHeader' },
      { text: 'Entidad', style: 'tableHeader' },
    ];
    const body: any[][] = [head];
    if (!data || data.length === 0) {
      return body; // Si no hay datos, devuelve solo el encabezado
    }
    data.forEach((row, index) => {
      const rowData = [
        row.noInventary ? String(row.noInventary) : '-',
        row.tuition || '-',
        row.classifier ? row.classifier.code : '-',
        row.classifier && row.classifier.equipmentType
          ? row.classifier.equipmentType.initials
          : '-',
        row.classifier && row.classifier.brand
          ? row.classifier.brand.name
          : '-',
        row.classifier && row.classifier.model
          ? row.classifier.model.name
          : '-',
        row.sNumber || '-',
        row.currentSituation ? row.currentSituation.initials : '-',
        row.technicalState ? row.technicalState.initials : '-',
        row.legalPerson ? row.legalPerson.name : '-',
      ];
      body.push(rowData);
    });
    return body;
  }

  private initAutomaticRefresh(): void {
    if (this.tabla?.reloadData) {
      this.tabla.reloadData();
      console.log('📊 Tabla refrescada:', new Date().toLocaleTimeString());
    }
  }

  private stopAutomaticRefresh(): void {
    if (this._resfreshSubscription) {
      this._resfreshSubscription.unsubscribe();
    }
  }
}
