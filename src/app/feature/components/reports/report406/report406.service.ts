import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map } from 'rxjs';
import { IReport406Interface } from '@feature/components/reports/report406/auxiliar/report406-interface';
import { GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE } from '@feature/components/reports/report406/report406.queries';

@Injectable({
  providedIn: 'root',
})
export class Report406Service {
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
        { key: 'equipment.currentSituation', alias: 'currentSituation' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
      ],
    };

    return this.apollo
      .watchQuery<{
        getEquipment: IPaginateOutDTO<IReport406Interface>;
      }>({
        query: GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE,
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
