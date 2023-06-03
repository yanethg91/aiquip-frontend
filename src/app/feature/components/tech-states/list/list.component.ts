// @Autor:Gianni Martinez
import { Component, ViewChild } from '@angular/core';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { ITechStates } from '../interfaces/tech-states.interface';
import { Router } from '@angular/router';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { TechStatesService } from '../tech-states.service';
import { TechStatesComponent } from '../create/tech-states.component';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<ITechStates>;

  data: ITechStates[] = [];

  constructor(
    public service: TechStatesService,
    private router: Router,
    private snackBarService: SnackBarService,
    public dialog: MatDialog
  ) {}

  add(): void {
    console.log('openDialog button');
    this.dialog
      .open(TechStatesComponent, {
        disableClose: true,
        width: '800px',
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        console.log(result);
      });
  }

  edit(id: string): void {
    console.log(id);
    this.dialog
      .open(TechStatesComponent, {
        disableClose: true,
        width: '800px',
        data: { createType: CrudDialogTypeEnum.EDIT },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        console.log(result);
      });
  }

  deleteMany() {
    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: 1,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        if (result) {
          // this.snackBarService?.openSnackBar('Test Messange', 'Cerrar');
        }
      });
  }
}
