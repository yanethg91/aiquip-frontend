import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, throwError } from 'rxjs';
import {
  GET_ALL_EQUIPMENTS_BY_EQUIPMENT_TYPE,
  GET_LEGAL_PEOPLE_NAMES_BY_IDS,
} from '@feature/components/reports/report406/report406.queries';
import { IReport406Data } from '@feature/components/reports/report406/auxiliar/report406-interface';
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

  findAllLegalPeopleNames(legalPersonIds: string[]) {
    return this.apollo
      .watchQuery<{
        getManyLegalPeopleNames: string;
      }>({
        query: GET_LEGAL_PEOPLE_NAMES_BY_IDS,
        variables: {
          ids: legalPersonIds,
        },
      })
      .valueChanges.pipe(
        map(({ data }) => data.getManyLegalPeopleNames),
        catchError((err) => {
          console.log('Error: ', err);
          return throwError(() => err);
        }),
      );
  }
}
