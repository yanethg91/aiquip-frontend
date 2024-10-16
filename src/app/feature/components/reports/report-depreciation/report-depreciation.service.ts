import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISelect,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IDepreciationInterface } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.interface';
import {
  GET_ALL_DEPRECIATION,
  GET_ALL_DEPRECIATIONS_BY_LEGAL_PERSON,
} from '@feature/components/reports/report-depreciation/report-depreciation.queries';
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
    page: IPaginateDTO,
    legalPersonIds?: string[] | null,
    includeChilds?: boolean | null,
  ) {
    const select: ISelect[] = [
      { key: 'depreciation.equipment', alias: 'equipment' },
      { key: 'equipment.classifier', alias: 'classifier' },
      { key: 'classifier.brand', alias: 'brand' },
      { key: 'classifier.model', alias: 'model' },
      { key: 'classifier.equipmentType', alias: 'equipmentType' },
    ];

    page.select = select;

    return this.apollo
      .watchQuery<{
        getDepreciationByLegalPersonIds: IPaginateOutDTO<IDepreciationInterface>;
      }>({
        query: GET_ALL_DEPRECIATIONS_BY_LEGAL_PERSON,
        variables: {
          page,
          legalPersonIds: legalPersonIds || [],
          includeChilds: includeChilds || false,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.getDepreciationByLegalPersonIds;
        }),
      );
  }
}
