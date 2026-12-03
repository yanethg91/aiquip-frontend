import { Component, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import {
  IInsumo,
  InsumoClassification,
  getInsumoClassificationLabel,
} from '../interfaces/insumo.interface';
import { InsumoService } from '../insumo.service';
import { SelectNomenclatorDialogComponent } from '../select-nomenclator/select-nomenclator-dialog.component';
import { PriceHistoryDialogComponent } from '../dialog/price-history-dialog.component';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'ai-insumo',
  templateUrl: './insumo.component.html',
  styleUrls: ['./insumo.component.scss'],
})
export class InsumoComponent {
  @ViewChild('tabla') tabla: any;

  constructor(
    public service: InsumoService,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get hasDataSelected(): boolean {
    return this.tabla?.selection?.hasValue() ?? false;
  }

  getClassificationLabel(classification: InsumoClassification): string {
    return getInsumoClassificationLabel(classification);
  }

  add(): void {
    this.dialog
      .open(SelectNomenclatorDialogComponent, {
        disableClose: true,
        width: '750px',
        maxHeight: '85vh',
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.snackBarService?.openSnackBar(
            GlobalFormInputsMessage.CREATE_SUCCESSFUL,
          );
          this.tabla?.reloadData?.();
        }
      });
  }

  edit(obj: IInsumo): void {
    // Se podria agregar un dialog de edicion simple (solo descripcion)
  }

  deleteMany(): void {
    const ids = this.tabla?.selection?.selected;
    if (!ids?.length) return;

    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteInsumo(ids)
            .pipe(
              catchError((error) => {
                this.snackBarService?.openSnackBar(
                  GlobalFormInputsMessage.DELETE_ERROR,
                  'error',
                );
                return throwError(() => error);
              }),
            )
            .subscribe(() => {
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.DELETE_SUCCESSFUL,
              );
              this.tabla?.reloadData?.();
              this.tabla?.selection?.clear?.();
            });
        }
      });
  }

  viewPrices(insumo: IInsumo): void {
    this.dialog
      .open(PriceHistoryDialogComponent, {
        disableClose: true,
        width: '550px',
        data: { insumoId: insumo.id, description: insumo.description },
      })
      .afterClosed()
      .subscribe((result) => {
        if (result) {
          this.tabla?.reloadData?.();
        }
      });
  }
}
