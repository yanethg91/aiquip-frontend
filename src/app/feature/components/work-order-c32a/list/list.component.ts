import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from 'src/app/shared/components/data-grid/component/data-grid.component';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IWorkOrderC32A } from '../interfaces/work-order-c32a.interface';
import { WorkOrderC32AService } from '../work-order-c32a.service';
import { AddComponent } from '../add/add.component';
import { FheEquiposDialog } from './fhe-equipos.dialog';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { catchError, throwError } from 'rxjs';

@Component({
  selector: 'ai-list-work-order-c32a',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IWorkOrderC32A>;

  data: IWorkOrderC32A[] = [];

  constructor(
    public service: WorkOrderC32AService,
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

  /** RF-EXP-08: FHE del mes y acumulado del año por equipo (C-34). */
  showFhe(): void {
    this.dialog.open(FheEquiposDialog, {
      width: '760px',
      data: {
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
      },
    });
  }

  /** RF-EXP-04: resumen legible de los tiempos por causal del registro. */
  causalSummary(row: IWorkOrderC32A): string {
    const list = row?.causalesTiempos ?? [];
    return list.length ? list.map((c) => `${c.causal} ${c.horas}h`).join(' · ') : '—';
  }

  /** RF-EXP-05: resumen legible de las interrupciones por clave oficial. */
  interrupcionSummary(row: IWorkOrderC32A): string {
    const list = row?.interrupciones ?? [];
    return list.length ? list.map((c) => `${c.clave} ${c.horas}h`).join(' · ') : '—';
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteWorkOrderC32A(ids)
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
