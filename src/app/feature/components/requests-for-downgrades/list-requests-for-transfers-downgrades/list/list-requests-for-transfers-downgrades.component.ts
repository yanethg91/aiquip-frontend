/* eslint-disable max-len */
import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IRequestsForTransfersDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfers-downgrades.interface';
import { RequestsForTransfersDowngradesService } from '../requests-for-transfers-downgrades.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { catchError, throwError } from 'rxjs';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { Cg20Component } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/cg20/cg20.component';
import { ApprovalOfTransferComponent } from '../approval-of-transfer/approval-of-transfer.component';

@Component({
  selector: 'ai-list-requests-for-transfers-downgrades',
  templateUrl: './list-requests-for-transfers-downgrades.component.html',
  styleUrl: './list-requests-for-transfers-downgrades.component.scss',
})
export class ListRequestsForTransfersDowngradesComponent {
  @ViewChild('table')
  table!: DataGridComponent<IRequestsForTransfersDowngrades>;

  data: IRequestsForTransfersDowngrades[] = [];
  selectedID?: string;

  constructor(
    public service: RequestsForTransfersDowngradesService,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  //SelectionFunctions
  get dataSelectId(): string[] {
    return this.table?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.table?.selection.hasValue() ?? false;
  }

  approve() {
    const ids: string[] = this.table.selection.selected;
    const items = this.table.selectionRaw.selected;

    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: 1,
          message:
            '¿Está seguro que desea aprobar la(s) solicitud(es) seleccionada(s)?',
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          console.log(
            'Llamar al servicio para aprobar las solicitudes...',
            ids,
          );
          this.service
            .approveRequestForTransferDowngrade(ids, items)
            .pipe(
              catchError((error) => {
                if (error.message === 'Sin permisos para esta acción') {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TRANSFER_DOWNGRADE_APPROVE_ERROR_USER,
                    'error',
                  );
                } else {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TRANSFER_DOWNGRADE_APPROVE_ERROR,
                    'error',
                  );
                }

                return throwError(error);
              }),
            )
            .subscribe(() => {
              this.table.reloadData();
              this.table.selection.clear();
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.TRANSFER_DOWNGRADE_APPROVE_SUCCESSFUL,
              );
            });
        }
      });
  }

  deny() {
    const ids: string[] = this.table.selection.selected;
    const items = this.table.selectionRaw.selected;

    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: 1,
          message:
            '¿Está seguro que desea denegar la(s) solicitud(es) seleccionada(s)?',
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          console.log(
            'Llamar al servicio para denegar las solicitudes...',
            ids,
          );
          this.service
            .denyRequestForTransferDowngrades(ids, items)
            .pipe(
              catchError((error) => {
                if (error.message === 'Sin permisos para esta acción') {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TRANSFER_DOWNGRADE_DENY_ERROR_USER,
                    'error',
                  );
                } else {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TRANSFER_DOWNGRADE_DENY_ERROR,
                    'error',
                  );
                }

                return throwError(error);
              }),
            )
            .subscribe(() => {
              this.table.reloadData();
              this.table.selection.clear();
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.TRANSFER_DOWNGRADE_DENY_SUCCESSFUL,
              );
            });
        }
      });
  }

  deleteMany() {
    const ids = this.table.selection.selected;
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
            .deleteRequestsForTransfersDowngrades(ids)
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
              this.table.reloadData();
              this.table.selection.clear();
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.DELETE_SUCCESSFUL,
              );
            });
        }
      });
  }

  cg20(row: any): void {
    this.dialog
      .open(Cg20Component, {
        disableClose: true,
        width: '1200px',
        data: { id: row.id, obj: row },
      })
      .afterClosed()
      .subscribe(() => {});
  }

  viewApprovalSheet() {
    this.dialog
      .open(ApprovalOfTransferComponent, {
        disableClose: true,
        width: '1200px',
        data: this.table.selectionRaw.selected, //Toma el objeto completo de la row seleccionada
      })
      .afterClosed()
      .subscribe();
  }
}
