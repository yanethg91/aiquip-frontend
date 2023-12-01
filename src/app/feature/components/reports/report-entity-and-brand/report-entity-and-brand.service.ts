import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map } from 'rxjs';
import { GET_ALL_EQUIPMENT } from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.queries';
import { Observable } from 'rxjs/internal/Observable';
import { IEquipmentReportData } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';

@Injectable()
export class ReportEntityAndBrandService {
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
  ): Observable<IPaginateOutDTO<IEquipmentReportData>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    console.log('yes');
    page.select = [
      {
        key: 'equipment.legalPerson',
        alias: 'legalPerson',
      },
      {
        key: 'equipment.classifier',
        alias: 'classifier',
      },
      {
        key: 'classifier.brand',
        alias: 'brand',
      },
      {
        key: 'classifier.model',
        alias: 'model',
      },
    ];

    return this.apollo
      .watchQuery<{ getEquipment: IPaginateOutDTO<IEquipmentReportData> }>({
        query: GET_ALL_EQUIPMENT,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.getEquipment;
        }),
      );
  }
}
