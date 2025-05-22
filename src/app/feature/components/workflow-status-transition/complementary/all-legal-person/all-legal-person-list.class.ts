import { CommonClass } from '@shared/class/common.class';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { AllLegalPersonService } from '@feature/components/workflow-status-transition/complementary/all-legal-person/all-legal-person.service';

export abstract class AllLegalPersonListClass extends CommonClass {
  protected snackBarService: SnackBarService = inject(SnackBarService);
  protected dialog: MatDialog = inject(MatDialog);

  abstract tabla?: DataGridComponent<ILegalPersonInterface>;
  abstract service: AllLegalPersonService;

  get dataSelectId(): string[] {
    return this.tabla?.selection.selected ?? [];
  }

  get hasDataSelected(): boolean {
    return this.tabla?.selection.hasValue() ?? false;
  }

  tableReload(): void {
    this.tabla?.reloadData();
  }

  fullUpdateTable(): void {
    this.tabla?.selection.clear();
    this.tableReload();
  }
}
