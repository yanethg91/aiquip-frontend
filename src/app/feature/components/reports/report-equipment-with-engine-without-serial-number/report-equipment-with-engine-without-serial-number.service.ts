import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  GET_ALL_EQUIPMENTS_EMPTY_ENGINE_SERIAL_NUMBER,
  GET_ALL_EQUIPMENTS_WITH_EMPTY_ENG_SERIAL_NUMBER,
} from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.queries';
import { map, throwError } from 'rxjs';
import { IEquipementsWithEngineWithoutSerialNumber } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.interface';
import { catchError } from 'rxjs/operators';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';

@Injectable({
  providedIn: 'root',
})
export class ReportEquipmentWithEngineWithoutSerialNumberService {
  equipments!: [];

  constructor(private apollo: Apollo) {}

  // findAll() {
  //   return this.apollo
  //     .watchQuery<{
  //       getEquipmentsEmptyEngineSerialNumber: IEquipementsWithEngineWithoutSerialNumber[];
  //     }>({
  //       query: GET_ALL_EQUIPMENTS_EMPTY_ENGINE_SERIAL_NUMBER,
  //     })
  //     .valueChanges.pipe(
  //       map(({ data }) => data.getEquipmentsEmptyEngineSerialNumber),
  //       catchError((err) => {
  //         console.log('Error', err);
  //         return throwError(() => err);
  //       }),
  //     );
  // }

  findAllPagination(legalPersonIds: string[] | null) {
    return this.apollo
      .watchQuery<{
        getEquipmentsEmptyEngineSerialNumber: IEquipementsWithEngineWithoutSerialNumber[];
      }>({
        query: GET_ALL_EQUIPMENTS_WITH_EMPTY_ENG_SERIAL_NUMBER,
        variables: {
          ids: legalPersonIds || [],
        },
      })
      .valueChanges.pipe(
        map(({ data }) => data.getEquipmentsEmptyEngineSerialNumber),
        catchError((err) => {
          console.log('Error: ', err);
          return throwError(() => err);
        }),
      );
  }

  findAllPagination(legalPersonIds: string[] | null) {
    return this.apollo
      .watchQuery<{
        getEquipmentsEmptyEngineSerialNumber: IEquipementsWithEngineWithoutSerialNumber[];
      }>({
        query: GET_ALL_EQUIPMENTS_WITH_EMPTY_ENG_SERIAL_NUMBER,
        variables: {
          ids: legalPersonIds || [],
        },
      })
      .valueChanges.pipe(
        map(({ data }) => data.getEquipmentsEmptyEngineSerialNumber),
        catchError((err) => {
          console.log('Error: ', err);
          return throwError(() => err);
        }),
      );
  }
}
