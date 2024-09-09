import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { GET_ALL_EQUIPMENTS_EMPTY_ENGINE_SERIAL_NUMBER } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.queries';
import { map, throwError } from 'rxjs';
import { IPaginateOutDTO } from '@shared/components/data-grid/component/interface';
import { IEquipementsWithEngineWithoutSerialNumber } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.interface';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ReportEquipmentWithEngineWithoutSerialNumberService {
  equipments!: [];
  constructor(private apollo: Apollo) {}

  findAll() {
    return this.apollo
      .watchQuery<{
        getEquipmentsEmptyEngineSerialNumber: IEquipementsWithEngineWithoutSerialNumber[];
      }>({
        query: GET_ALL_EQUIPMENTS_EMPTY_ENGINE_SERIAL_NUMBER,
      })
      .valueChanges.pipe(
        map(({ data }) => data.getEquipmentsEmptyEngineSerialNumber),
        catchError((err) => {
          console.log('Error', err);
          return throwError(() => err);
        }),
      );
  }
}
