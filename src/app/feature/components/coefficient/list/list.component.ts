import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { ICoefficient, COEFFICIENT_TYPE_LABELS, CoefficientType } from '../interface/coefficient.interface';
import { CoefficientService } from '../coefficient.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { CreateComponent } from '../create/create.component';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'ai-coefficient-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<ICoefficient>;

  constructor(
    public service: CoefficientService,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  getTypeLabel(type: CoefficientType): string {
    return COEFFICIENT_TYPE_LABELS[type] || type;
  }

  add(): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '800px',
        data: {
          createType: CrudDialogTypeEnum.CREATE,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) this.tabla.reloadData();
      });
  }

  edit(row: ICoefficient): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) this.tabla.reloadData();
      });
  }

  deleteMany(): void {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteCoefficient(ids)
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
}
