import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { IRequestsForTechnicalDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';
import { RequestsForTechnicalDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.service';

@Component({
  selector: 'ai-list-requests-for-technical-downgrades',
  templateUrl: './list-requests-for-technical-downgrades.component.html',
  styleUrls: ['./list-requests-for-technical-downgrades.component.scss'],
})
export class ListRequestsForTechnicalDowngradesComponent {
  @ViewChild('table')
  table!: DataGridComponent<IRequestsForTechnicalDowngrades>;

  data: IRequestsForTechnicalDowngrades[] = [];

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
}
