import { Component, inject, OnDestroy, ViewChild } from '@angular/core';
import { AllLegalPersonListClass } from '@feature/components/workflow-status-transition/complementary/all-legal-person/all-legal-person-list.class';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { Subject, takeUntil } from 'rxjs';
import { TFilter } from '@shared/components/data-grid/component/type/filter.type';
import { AllLegalPersonService } from '@feature/components/workflow-status-transition/complementary/all-legal-person/all-legal-person.service';
import { SelectedLegalPersonService } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.service';

@Component({
  selector: 'ai-all-legal-person',
  templateUrl: './all-legal-person.component.html',
  styleUrl: './all-legal-person.component.scss',
})
export class AllLegalPersonComponent
  extends AllLegalPersonListClass
  implements OnDestroy
{
  @ViewChild('tabla')
  override tabla?: DataGridComponent<ILegalPersonInterface>;

  unsubscribe$: Subject<boolean> = new Subject<boolean>();
  data?: ILegalPersonInterface[];

  defaultFilter: TFilter = 'CONTAINS';

  service: AllLegalPersonService = inject(AllLegalPersonService);

  constructor(private selectedLegalPersonService: SelectedLegalPersonService) {
    super();
    this.service.findAllPagination(0, 1000).subscribe((data) => {
      this.data = data.items;
    });
    this.selectedLegalPersonService.updateSubjectBehavior
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: boolean) => {
        if (data) {
          this.tabla!.selection.clear();
          this.tabla!.reloadData();
        }
      });
  }

  addItem() {
    this.selectedLegalPersonService.addElements(
      this.tabla?.selection?.selected as string[],
    );
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next(true);
    this.unsubscribe$.complete();
  }
}
