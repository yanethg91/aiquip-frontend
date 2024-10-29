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
    console.log('Abre modal de depreciacion');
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
}
