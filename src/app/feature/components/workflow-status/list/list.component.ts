import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import { WorkflowStatusService } from '@feature/components/workflow-status/workflow-status.service';
import { Router } from '@angular/router';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { CreateComponent } from '@feature/components/workflow-status/create/create.component';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';

@Component({
  selector: 'ai-list-workflow-status',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IWorkflowStatus>;

  data: IWorkflowStatus[] = [];

  constructor(
    public service: WorkflowStatusService,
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

  add() {
    console.log('Abrir boton de crear...');
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '900px',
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
    console.log('fila a editar...', row);
    this.dialog
      .open(CreateComponent, {
        disableClose: true,
        width: '900px',
        data: {
          createType: CrudDialogTypeEnum.EDIT,
          obj: row,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        this.tabla.reloadData();
        console.log(result);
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
          if (result) {
            this.service.deleteWorkflowStatus(ids).subscribe(() => {
              this.tabla.reloadData();
              this.tabla.selection.clear();
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.DELETE_SUCCESSFUL,
              );
            });
          }
        }
      });
  }
}
