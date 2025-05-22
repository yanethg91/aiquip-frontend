import { CommonClass } from '@shared/class/common.class';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { SelectedLegalPersonService } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.service';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';

export abstract class SelectedLegalPersonListClass extends CommonClass {
  protected snackBarService: SnackBarService = inject(SnackBarService);
  protected dialog: MatDialog = inject(MatDialog);
  protected service: SelectedLegalPersonService = inject(
    SelectedLegalPersonService,
  );

  abstract selectedTabla?: DataGridComponent<ILegalPersonInterface>;

  get dataSelectId(): string[] {
    return this.selectedTabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.selectedTabla?.selection.hasValue() ?? false;
  }

  tableReload(): void {
    this.selectedTabla?.reloadData();
  }

  fullUpdateTable(): void {
    this.selectedTabla?.selection.clear();
    this.tableReload();
  }
}
