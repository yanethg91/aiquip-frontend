import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map } from 'rxjs';
import {
  GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE,
  GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
} from '@feature/components/reports/report411/report411.queries';
import { IReport411Data } from '@feature/components/reports/report411/auxiliar/report411-interface';
import { Observable } from 'rxjs/internal/Observable';
import {
  IEquipmentReportData
} from "@feature/components/reports/report-107/list/auxiliar/equipment-without-serial.interface";

@Injectable({
  providedIn: 'root',
})
export class Report411Service {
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
        getEquipment: IPaginateOutDTO<IReport411Data>;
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

  findAllPaginationByEntities(
    page: IPaginateDTO,
    legalPersonIds: string[] | null,
    includeChilds: boolean | null,
  ): Observable<IPaginateOutDTO<IReport411Data>> {
    page.select = [
      { key: 'equipment.classifier', alias: 'classifier' },
      { key: 'classifier.equipmentType', alias: 'equipmentType' },
      { key: 'classifier.brand', alias: 'brand' },
      { key: 'classifier.model', alias: 'model' },
      { key: 'classifier.country', alias: 'country' },
      { key: 'equipment.currentSituation', alias: 'currentSituation' },
      { key: 'equipment.technicalState', alias: 'technicalState' },
      { key: 'equipment.legalPerson', alias: 'legalPerson' },
    ];

    return this.apollo
      .watchQuery<{
        findAllEquipmentsByLegalPerson: IPaginateOutDTO<IReport411Data>;
      }>({
        query: GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
        variables: {
          page,
          ids: legalPersonIds || [],
          includeChilds: includeChilds || false,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.findAllEquipmentsByLegalPerson;
        }),
      );
  }
}
