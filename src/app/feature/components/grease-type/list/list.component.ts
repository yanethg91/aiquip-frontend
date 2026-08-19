import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { IGreaseType } from '../interface/grease-type.interface';
import { GreaseTypeService } from '../grease-type.service';
import { CreateComponent } from '../create/create.component';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'ai-grease-type-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  @ViewChild('tabla') tabla!: DataGridComponent<IGreaseType>;

  constructor(
    public service: GreaseTypeService,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  add(): void {
    this.dialog.open(CreateComponent, {
      disableClose: true, width: '800px',
      data: { createType: CrudDialogTypeEnum.CREATE },
    }).afterClosed().subscribe((r: boolean) => { if (r) this.tabla.reloadData(); });
  }

  edit(row: IGreaseType): void {
    this.dialog.open(CreateComponent, {
      disableClose: true, width: '800px',
      data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
    }).afterClosed().subscribe((r: boolean) => { if (r) this.tabla.reloadData(); });
  }

  deleteMany(): void {
    const ids = this.tabla.selection.selected;
    this.dialog.open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed().subscribe((result: boolean) => {
        if (result) {
          this.service.deleteGreaseType(ids).pipe(
            catchError((error) => { this.snackBarService?.openSnackBar(GlobalFormInputsMessage.DELETE_ERROR, 'error'); return throwError(error); }),
          ).subscribe(() => { this.tabla.reloadData(); this.tabla.selection.clear(); this.snackBarService?.openSnackBar(GlobalFormInputsMessage.DELETE_SUCCESSFUL); });
        }
      });
  }
}
