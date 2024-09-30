import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, throwError } from 'rxjs';
import { GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE } from '@feature/components/reports/report406/report406.queries';
import { IReport406Data } from '@feature/components/reports/report406/auxiliar/report406-interface';
import { IEquipementsWithEngineWithoutSerialNumber } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.interface';
import { GET_ALL_EQUIPMENTS_WITH_EMPTY_ENG_SERIAL_NUMBER } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.queries';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Report406Service {
  constructor(private apollo: Apollo) {}

  findAllPagination(legalPersonIds: string[] | null) {
    return this.apollo
      .watchQuery<{
        getEquipmentsByEquipmentType: IReport406Data[];
      }>({
        query: GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE,
        variables: {
          ids: legalPersonIds || [],
        },
      })
      .valueChanges.pipe(
        map(({ data }) => data.getEquipmentsByEquipmentType),
        catchError((err) => {
          console.log('Error: ', err);
          return throwError(() => err);
        }),
      );
  }
}
