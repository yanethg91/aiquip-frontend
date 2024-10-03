import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { FIND_ALL_EQUIPMENTS } from '@feature/components/reports/report-filtered-fields/report-filtered-fields.queries';
import { IManageFilteredReportInterface } from '@feature/components/reports/report-filtered-fields/interfaces/manage-filtered-report.interface';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteredFieldsService {
  constructor(
    private apollo: Apollo,
    private readonly snackbarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IManageFilteredReportInterface>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      searchFields,
      orSearchFields,
    };

    return this.apollo
      .watchQuery({
        query: FIND_ALL_EQUIPMENTS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          console.log(data.data);
          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IManageFilteredReportInterface>;
            }
          ).getEquipment;
        }),
      );
  }
}
