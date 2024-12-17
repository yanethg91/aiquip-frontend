import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IUnsubscribeTechRequest } from '@shared/interfaces/unsubscribe-tech-request.interface';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { UnsubscribeTechRequestsService } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/unsubscribe-tech-requests.service';

@Component({
  selector: 'ai-unsubscribe-tech-request-list',
  templateUrl: './unsubscribe-tech-requests-list.component.html',
  styleUrls: ['./unsubscribe-tech-requests-list.component.scss'],
})
export class UnsubscribeTechRequestsListComponent {
  @ViewChild('table')
  table!: DataGridComponent<IUnsubscribeTechRequest>;

  data: IUnsubscribeTechRequest[] = [];

  constructor(
    public service: UnsubscribeTechRequestsService,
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
}
