import { ComponentType } from '@angular/cdk/overlay';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { CrudDialogTypeEnum, WidthDialogEnum } from '@shared/enums/dialog.enum';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { IDeleteResourceService } from '@shared/interfaces/delete-resource-service.interface';

export abstract class ClassifierListClass {
  protected snackBarService: SnackBarService = inject(SnackBarService);
  protected dialog: MatDialog = inject(MatDialog);

  abstract tabla?: DataGridComponent<IClasEq>;
  abstract createComponent: ComponentType<unknown>;
  abstract editComponent: ComponentType<unknown>;
  abstract service: IDeleteResourceService;

  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  add(): void {
    this.openDialog(this.createComponent, undefined, CrudDialogTypeEnum.CREATE);
  }

  edit(id: string): void {
    console.log(id);
    this.openDialog(this.editComponent, id, CrudDialogTypeEnum.EDIT);
  }

  openDialog(
    component: ComponentType<unknown>,
    id?: string,
    type?: CrudDialogTypeEnum,
  ): void {
    console.log(id);
    this.dialog
      .open(component, {
        disableClose: true,
        width: WidthDialogEnum.STANDARD,
        data: {
          createType: type,
          id,
          obj: {
            id: id,
          },
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        result && this.tableReload();
      });
  }

  deleteMany() {
    if (!this.hasDataSelected) return;
    const ids = this.dataSelectId;
    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: ids.length,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service.remove(ids).subscribe({
            next: () => {
              this.fullUpdateTable();
            },
            error: () => {
              this.snackBarService.openSnackBar(
                SnackBarMessageEnum.DELETE_ERROR,
                'error',
              );
              this.fullUpdateTable();
            },
          });
        }
      });
  }

  tableReload(): void {
    this.tabla?.reloadData();
  }

  fullUpdateTable(): void {
    this.tabla?.selection.clear();
    this.tableReload();
  }
}
