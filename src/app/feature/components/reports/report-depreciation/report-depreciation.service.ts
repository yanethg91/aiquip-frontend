import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IDepreciationInterface } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.interface';
import { GET_ALL_DEPRECIATION } from '@feature/components/reports/report-depreciation/report-depreciation.queries';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportDepreciationService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ) {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
      select: [
        { key: 'depreciation.equipment', alias: 'equipment' },
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
      ],
    };

    return this.apollo
      .watchQuery<{
        getDepreciation: IPaginateOutDTO<IDepreciationInterface>;
      }>({
        query: GET_ALL_DEPRECIATION,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.getDepreciation;
        }),
      );
  }
}
