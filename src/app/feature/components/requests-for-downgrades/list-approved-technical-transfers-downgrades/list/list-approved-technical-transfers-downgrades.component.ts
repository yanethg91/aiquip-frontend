import { Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IApprovedRequestsForTechnicalTransfersDowngrades } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/interfaces/approved-requests-for-technical-transfers-downgrades.interface';
import { ApprovedTechnicalTransfersDowngradesService } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/approved-technical-transfers-downgrades.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'ai-list-approved-technical-transfers-downgrades',
  templateUrl: './list-approved-technical-transfers-downgrades.component.html',
  styleUrl: './list-approved-technical-transfers-downgrades.component.scss',
})
export class ListApprovedTechnicalTransfersDowngradesComponent {
  @ViewChild('table')
  table!: DataGridComponent<IApprovedRequestsForTechnicalTransfersDowngrades>;

  data: IApprovedRequestsForTechnicalTransfersDowngrades[] = [];

  constructor(
    public service: ApprovedTechnicalTransfersDowngradesService,
    private snackBar: SnackBarService,
    public dialog: MatDialog,
    private router: Router,
  ) {}

  get dataSelectId(): string[] {
    return this.table?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.table?.selection.hasValue() ?? false;
  }

  navigateToApprovedTechnicalDowngrades() {
    this.router.navigate([
      'requests-for-downgrades/approved-technical-downgrades',
    ]);
  }

  approve() {
    const ids: string[] = this.table.selection.selected;
    const items = this.table.selectionRaw.selected;
  }

  template() {
    const ids: string[] = this.table.selection.selected;
    const items = this.table.selectionRaw.selected;
  }

  request() {
    const ids: string[] = this.table.selection.selected;
    const items = this.table.selectionRaw.selected;
  }
}
