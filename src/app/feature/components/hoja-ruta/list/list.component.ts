import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from 'src/app/shared/components/data-grid/component/data-grid.component';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IHojaRuta } from '../interfaces/hoja-ruta.interface';
import { HojaRutaService } from '../hoja-ruta.service';
import { CreateComponent } from '../create/create.component';
import { ResumenDialog } from './resumen.dialog';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { catchError, throwError } from 'rxjs';

/** RF-EXP-11: Hoja de Ruta de transporte (cuadros I-IV). */
@Component({
  selector: 'ai-list-hoja-ruta',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IHojaRuta>;

  constructor(
    public service: HojaRutaService,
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
        width: '900px',
        data: { createType: CrudDialogTypeEnum.CREATE },
      })
      .afterClosed()
      .subscribe(() => this.tabla.reloadData());
  }

  edit(row: IHojaRuta): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '900px',
        data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
      })
      .afterClosed()
      .subscribe(() => this.tabla.reloadData());
  }

  /** RF-EXP-11: resumen con los cuadros I-IV del período. */
  openResumen(): void {
    this.dialog.open(ResumenDialog, { width: '860px' });
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteHojaRuta(ids as unknown as string[])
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
