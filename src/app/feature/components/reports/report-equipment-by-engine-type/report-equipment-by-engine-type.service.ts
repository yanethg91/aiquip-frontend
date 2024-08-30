import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IEquipmentByEngineTypeInterface } from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.interface';
import { GET_ALL_EQUIPMENTS_BY_ENGINE_TYPE } from '@feature/components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.queries';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportEquipmentByEngineTypeService {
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
        { key: 'classifier.machineryType', alias: 'machineryType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
      ],
    };

    return this.apollo
      .watchQuery<{
        getEquipment: IPaginateOutDTO<IEquipmentByEngineTypeInterface>;
      }>({
        query: GET_ALL_EQUIPMENTS_BY_ENGINE_TYPE,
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
