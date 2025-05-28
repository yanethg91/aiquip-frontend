import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { WorkflowStatusTransitionService } from '../workflow-status-transition.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { CreateComponent } from '@feature/components/workflow-status-transition/create/create.component';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IWorkflowStatusTransitionDatagrid } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition-datagrid.interface';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { IWorkflowStatusTransitionInterface } from '@feature/components/workflow-status-transition/dto/workflow-status-transition-interface.dto';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IWorkflowStatusTransitionDatagrid>;

  data: IWorkflowStatusTransitionDatagrid[] = [];

  constructor(
    public service: WorkflowStatusTransitionService,
    private snackbarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  add() {
    console.log('Crear nueva transición de flujo de trabajo...');
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '1800px',
        height: '720px',
        data: {
          createType: CrudDialogTypeEnum.CREATE,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        this.tabla.reloadData();
        console.log(result);
      });
  }

  edit(row: any) {
    console.log('Editar transición de flujo de trabajo...', row);
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '1800px',
        height: '720px',
        data: {
          createType: CrudDialogTypeEnum.EDIT,
          obj: {
            ...row,
            techLowTypes: row.techLowType ? [row.techLowType] : [],
          } as IWorkflowStatusTransitionInterface,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        this.tabla.reloadData();
      });
  }

  deleteMany() {
    const ids = this.tabla.selection.selected;
    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: 1,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          this.service.delete(ids).subscribe(() => {
            this.tabla.reloadData();
            this.tabla.selection.clear();
            this.snackbarService?.openSnackBar(
              GlobalFormInputsMessage.DELETE_SUCCESSFUL,
            );
          });
        }
      });
  }
}
