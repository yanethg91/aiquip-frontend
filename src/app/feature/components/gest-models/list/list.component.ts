import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

import { MatDialog } from '@angular/material/dialog';

import { DataGridComponent } from 'src/app/shared/components/data-grid/component/data-grid.component';
import { DialogBasicComponent } from 'src/app/core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { IGestModels } from '../interfaces/gest-models.interface';
import { GestModelsService } from '../gest-models.service';
import { CreateComponent } from '../create/create.component';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { EditComponent } from '../edit/edit.component';
import { catchError, throwError } from 'rxjs';
@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  // @Output() emitter = new EventEmitter<Array<unknown>>();
  // @Input() hideOptions = false;
  @ViewChild('tabla')
  tabla!: DataGridComponent<IGestModels>;

  data: IGestModels[] = [];

  constructor(
    public service: GestModelsService,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  // @Output()
  // emitSelectedValues(event: Array<unknown>) {
  //   this.emitter.emit(event);
  // }
  get dataSelectId(): string[] {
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
        data: {
          createType: CrudDialogTypeEnum.CREATE,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        this.tabla.reloadData();
      });
  }

  edit(row: any): void {
    this.dialog
      .open(EditComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.EDIT, obj: row },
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
          this.service
            .deleteModel(ids)
            .pipe(
              catchError((error) => {
                // Aquí puedes manejar el error, por ejemplo, mostrando un mensaje de error
                this.snackBarService?.openSnackBar(
                  GlobalFormInputsMessage.DELETE_ERROR,
                  'error',
                );
                // Y luego re-lanza el error para que pueda ser capturado por otros operadores
                return throwError(error);
              }),
            )
            .subscribe(() => {
              this.tabla.reloadData();
              this.tabla.selection.clear();
              this.snackBarService?.openSnackBar(
                GlobalFormInputsMessage.DELETE_SUCCESSFUL,
              );
            });
        }
      });
  }
}
