import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SelectedLegalPersonListClass } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person-list.class';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { Subject, takeUntil } from 'rxjs';
import { TFilter } from '@shared/components/data-grid/component/type/filter.type';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { SelectedLegalPersonService } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.service';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';

@Component({
  selector: 'ai-selected-legal-person',
  templateUrl: './selected-legal-person.component.html',
  styleUrl: './selected-legal-person.component.scss',
})
export class SelectedLegalPersonComponent
  extends SelectedLegalPersonListClass
  implements OnInit, OnDestroy
{
  @ViewChild('selectedTabla')
  override selectedTabla?: DataGridComponent<ILegalPersonInterface>;

  unsubscribe$: Subject<boolean> = new Subject<boolean>();

  defaultFilter: TFilter = 'CONTAINS';

  dialogRef?: MatDialogRef<DialogBasicComponent>;

  tags: any[] = [];

  constructor(public override service: SelectedLegalPersonService) {
    super();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next(true);
    this.unsubscribe$.complete();
  }

  ngOnInit(): void {
    this.service.updateSubjectBehavior
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: boolean) => {
        if (data) {
          this.selectedTabla!.reloadData();
          this.service.updateSubjectBehavior.next(false);
        }
      });
  }

  openDialog(): void {
    this.dialogRef = this.dialog.open(DialogBasicComponent, {
      data: { value: 1 },
    });
  }

  deleteRow(id: string) {
    this.openDialog();
    this.dialogRef?.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.tags = [];
        const page: IPaginateDTO = {
          take: 1,
          searchFields: [
            {
              field: 'legalPerson.id',
              operation: 'EQUALS' as AllowedOperation,
              values: [id],
            },
          ],
        };
        this.service.deleteData(id);
      }
    });
  }
}
