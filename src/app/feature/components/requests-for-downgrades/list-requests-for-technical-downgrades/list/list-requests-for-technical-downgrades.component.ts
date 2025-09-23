/* eslint-disable max-len */
import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { RequestsForTechnicalDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.service';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { catchError, throwError } from 'rxjs';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { IRequestsTechnicalDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';
import { RequestComponent } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/request/request.component';
import { ApprovalOfTechnicalDowngradeComponent } from '../approval-of-technical-downgrade/approval-of-technical-downgrade.component';

@Component({
  selector: 'ai-list-requests-for-technical-downgrades',
  templateUrl: './list-requests-for-technical-downgrades.component.html',
  styleUrls: ['./list-requests-for-technical-downgrades.component.scss'],
})
export class ListRequestsForTechnicalDowngradesComponent {
  @ViewChild('table')
  table!: DataGridComponent<IRequestsTechnicalDowngrades>;

  data: IRequestsTechnicalDowngrades[] = [];

  constructor(
    public service: RequestsForTechnicalDowngradesService,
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
            .deleteRequestsForTechnicalDowngrades(ids)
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
            `1. Verificar si las solicitudes ya están aprobadas.
            2. Llamar al servicio para aprobar las solicitudes.`,
            ids,
          );
          this.service
            .approveRequestForTechnicalDowngrade(ids, items)
            .pipe(
              catchError((error) => {
                if (error.message === 'Sin permisos para esta acción') {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_APPROVE_ERROR_USER,
                    'error',
                  );
                } else {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_APPROVE_ERROR,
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
                GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_APPROVE_SUCCESSFUL,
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
            .denyRequestForTechnicalDowngrades(ids, items)
            .pipe(
              catchError((error) => {
                if (error.message === 'Sin permisos para esta acción') {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_DENY_ERROR_USER,
                    'error',
                  );
                } else {
                  this.snackBarService?.openSnackBar(
                    GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_DENY_ERROR,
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
                GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_DENY_SUCCESSFUL,
              );
            });
        }
      });
  }

  request(row: any): void {
    this.dialog
      .open(RequestComponent, {
        disableClose: true,
        width: '1200px',
        data: { id: row.id, obj: row },
      })
      .afterClosed()
      .subscribe(() => {});
  }

  viewApprovalSheet() {
    this.dialog
      .open(ApprovalOfTechnicalDowngradeComponent, {
        disableClose: true,
        width: '1200px',
        data: this.table.selectionRaw.selected, //Toma el objeto completo de la row seleccionada
      })
      .afterClosed()
      .subscribe();
  }
}
