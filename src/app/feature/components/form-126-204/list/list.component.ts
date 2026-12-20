import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from 'src/app/shared/components/data-grid/component/data-grid.component';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IForm126_204 } from '../interfaces/form-126-204.interface';
import { Form126_204Service } from '../form-126-204.service';
import { AddComponent } from '../add/add.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'ai-list-form-126-204',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IForm126_204>;

  data: IForm126_204[] = [];

  constructor(
    public service: Form126_204Service,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  add(): void {
    this.dialog
      .open(AddComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.CREATE },
      })
      .afterClosed()
      .subscribe(() => this.tabla.reloadData());
  }

  edit(row: any): void {
    this.dialog
      .open(AddComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
      })
      .afterClosed()
      .subscribe(() => this.tabla.reloadData());
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteForm126_204(ids)
            .pipe(
              catchError((error) => {
                this.snackBarService?.openSnackBar(GlobalFormInputsMessage.DELETE_ERROR, 'error');
                return throwError(error);
              }),
            )
            .subscribe(() => {
              this.tabla.reloadData();
              this.tabla.selection.clear();
              this.snackBarService?.openSnackBar(GlobalFormInputsMessage.DELETE_SUCCESSFUL);
            });
        }
      });
  }
}
