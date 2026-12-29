import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from 'src/app/shared/components/data-grid/component/data-grid.component';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IMtp6 } from '../interfaces/mtp6.interface';
import { Mtp6Service } from '../mtp6.service';
import { CreateComponent } from '../create/create.component';
import { EstimadosRgDialog } from './estimados-rg.dialog';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'ai-list-mtp6',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IMtp6>;

  data: IMtp6[] = [];

  constructor(
    public service: Mtp6Service,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get dataSelectId(): (string | number)[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  add(): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.CREATE },
      })
      .afterClosed()
      .subscribe(() => this.tabla.reloadData());
  }

  edit(row: any): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
      })
      .afterClosed()
      .subscribe(() => this.tabla.reloadData());
  }

  /** RF-MNT-18: estimados RG (fecha estimada de próxima RG y vencidas). */
  openEstimadosRg(): void {
    this.dialog.open(EstimadosRgDialog, { width: '920px' });
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteMtp6(ids as unknown as number[])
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
