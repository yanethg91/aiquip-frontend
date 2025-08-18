import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IApprovedRequestsForTechnicalTransfersDowngrades } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/interfaces/approved-requests-for-technical-transfers-downgrades.interface';
import { ListTechnicalDowngradesService } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list-technical/list-technical-downgrades.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'ai-list-technical',
  templateUrl: './list-technical.component.html',
  styleUrl: './list-technical.component.scss',
})
export class ListTechnicalComponent implements AfterViewInit {
  @ViewChild('table')
  table!: DataGridComponent<IApprovedRequestsForTechnicalTransfersDowngrades>;

  data: IApprovedRequestsForTechnicalTransfersDowngrades[] = [];

  constructor(
    public service: ListTechnicalDowngradesService,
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

  ngAfterViewInit(): void {
    console.log('ESTOY AQUI');
    console.log(this.table.dataSource.data);
  }



  navigateToApprovedTransferDowngrades() {
    this.router.navigate([
      'requests-for-downgrades/approved-requests-tech-trans-downgrades',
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
