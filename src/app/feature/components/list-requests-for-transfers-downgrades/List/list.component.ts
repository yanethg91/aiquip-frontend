import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IRequestsForTransfersDowngrades } from '../Interfaces/request-for-transfers-downgrades.interface';
import { RequestsForTransfersDowngradesService } from '../requests-for-transfers-downgrades.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'ai-list-requests-for-transfers-downgrades',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  @ViewChild('tabla')
  tabla!: DataGridComponent<IRequestsForTransfersDowngrades>;

  data: IRequestsForTransfersDowngrades[] = [];

  constructor(
    public service: RequestsForTransfersDowngradesService,
    private snackBarService: SnackBarService,
    public dialog: MatDialog,
  ) {}

  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }
}
