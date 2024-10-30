import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { DepreciationComponent } from '@feature/components/inv-eq/depreciation/depreciation.component';
import { PlanillaComponent } from '@feature/components/inv-eq/planilla/planilla.component';
import { UnsubscribeComponent } from '@feature/components/inv-eq/unsubscribe/unsubscribe.component';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { UploadService } from '@shared/components/upload/upload.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { CreateComponent } from '../module/create.component';
import { EditComponent } from '../module/edit.component';
import { catchError } from 'rxjs/operators';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { throwError } from 'rxjs';
import * as pdfMake from 'pdfmake/build/pdfmake';
import { TDocumentDefinitions, TableCell } from 'pdfmake/interfaces';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  // @Output() emitter = new EventEmitter<Array<unknown>>();
  // @Input() hideOptions = false;
  @ViewChild('tabla')
  tabla!: DataGridComponent<IInventaryEquipment>;

  data: IInventaryEquipment[] = [];

  constructor(
    public service: InventaryEquipmentService,
    private router: Router,
    private snackBarService: SnackBarService,
    private uploadService: UploadService,
    public dialog: MatDialog,
  ) {}

  // @Output()
  // emitSelectedValues(event: Array<unknown>) {
  //   this.emitter.emit(event);
  // }
  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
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

  darBaja(): void {
    this.dialog
      .open(UnsubscribeComponent, {
        disableClose: true,
        panelClass: 'full-width-dialog',
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        console.log(result);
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
      });
  }

  print() {
    const data = this.tabla.dataSource.data;

    const documentDefinition: TDocumentDefinitions = {
      pageOrientation: 'landscape', // Cambiar la orientación de la página
      pageSize: 'A3', // Cambiar el tamaño de la página a A3
      pageMargins: [20, 20, 20, 20],
      content: [
        { text: 'Inventario de Equipos', style: 'header' },
        {
          table: {
            headerRows: 1,
            widths: ['*', '*', '*', '*', '*', '*', '*', '*', '*', '*'],
            body: this.buildTableBody(data),
          },
          layout: {
            fillColor: (rowIndex: number) => {
              return rowIndex === 0 ? '#CCCCCC' : null;
            },
            hLineWidth: () => 0.5,
            vLineWidth: () => 0.5,
            hLineColor: () => '#aaaaaa',
            vLineColor: () => '#aaaaaa',
          },
        },
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
          margin: [0, 0, 0, 10] as [number, number, number, number],
        },
        tableHeader: {
          bold: true,
          fontSize: 13,
          color: 'black',
        },
      },
      defaultStyle: {
        alignment: 'center',
      },
    };

    pdfMake.createPdf(documentDefinition).open();
  }

  private buildTableBody(data: any[]): any[][] {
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

    data.forEach((row) => {
      const rowData = [
        row.noInventary ? String(row.noInventary) : '-',
        row.tuition || '-',
        row.classifier ? row.classifier.code : '-',
        row.classifier && row.classifier.equipmentType
          ? row.classifier.equipmentType.name
          : '-',
        row.classifier && row.classifier.brand
          ? row.classifier.brand.name
          : '-',
        row.classifier && row.classifier.model
          ? row.classifier.model.name
          : '-',
        row.sNumber || '-',
        row.currentSituation ? row.currentSituation.name : '-',
        row.technicalState ? row.technicalState.name : '-',
        row.legalPerson ? row.legalPerson.name : '-',
      ];

      body.push(rowData);
    });

    return body;
  }
}
