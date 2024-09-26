import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map } from 'rxjs';
import { GET_ALL_EQUIPMENT_REPORT415 } from '@feature/components/reports/report415/report415-queries';
import { IReport415Data } from '@feature/components/reports/report415/auxiliar/report415-interface';

@Injectable({
  providedIn: 'root',
})
export class Report415Service {
  constructor(private apollo: Apollo) {}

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
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'classifier.country', alias: 'country' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
      ],
    };

    return this.apollo
      .watchQuery<{
        getEquipment: IPaginateOutDTO<IReport415Data>;
      }>({
        query: GET_ALL_EQUIPMENT_REPORT415,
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
