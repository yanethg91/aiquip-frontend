import { Component, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from 'src/app/shared/components/data-grid/component/data-grid.component';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IBalanceMechanization, IMechanizationConsolidated } from '../interfaces/balance-mechanization.interface';
import { BalanceMechanizationService } from '../balance-mechanization.service';
import { CreateComponent } from '../create/create.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { catchError, throwError } from 'rxjs';

/**
 * RF-BAL-12: informe de trabajos mecanizados y grado de mecanización.
 * Lista de informes + consolidación anual por UEB del balance/tablero.
 */
@Component({
  selector: 'ai-list-balance-mechanization',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IBalanceMechanization>;

  data: IBalanceMechanization[] = [];

  /** Filtros de la consolidación anual. */
  year = String(new Date().getFullYear());
  consolidated: IMechanizationConsolidated | null = null;
  loadingConsolidated = false;

  constructor(
    public service: BalanceMechanizationService,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this.refreshConsolidated();
  }

  refreshConsolidated(): void {
    if (!/^\d{4}$/.test(this.year)) return;
    this.loadingConsolidated = true;
    this.service.consolidated(this.year).subscribe({
      next: (con) => {
        this.consolidated = con;
        this.loadingConsolidated = false;
      },
      error: () => {
        this.consolidated = null;
        this.loadingConsolidated = false;
      },
    });
  }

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
      .subscribe(() => {
        this.tabla.reloadData();
        this.refreshConsolidated();
      });
  }

  edit(row: any): void {
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
      })
      .afterClosed()
      .subscribe(() => {
        this.tabla.reloadData();
        this.refreshConsolidated();
      });
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, { data: { value: 1 } })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service
            .deleteBalanceMechanization(ids as unknown as string[])
            .pipe(
              catchError((error) => {
                this.snackBarService?.openSnackBar(GlobalFormInputsMessage.DELETE_ERROR, 'error');
                return throwError(error);
              }),
            )
            .subscribe(() => {
              this.tabla.reloadData();
              this.tabla.selection.clear();
              this.refreshConsolidated();
              this.snackBarService?.openSnackBar(GlobalFormInputsMessage.DELETE_SUCCESSFUL);
            });
        }
      });
  }
}
