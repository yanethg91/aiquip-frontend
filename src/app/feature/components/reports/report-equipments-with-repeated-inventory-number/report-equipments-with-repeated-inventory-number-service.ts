import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { map, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { IEquipmentsWithRepeatedInventoryNumberData } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-interface';
import {
  GET_ALL_EQUIPMENT_WITH_REPEATED_INVENTORY_NUMBER,
  GET_LEGAL_PEOPLE_NAMES_BY_IDS,
} from '@feature/components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number.queries';

@Injectable({
  providedIn: 'root',
})
export class ReportEquipmentWithRepeatedInventoryNumberService {
  constructor(private apollo: Apollo) {}

  findAllPagination(legalPersonIds: string[] | null) {
    return this.apollo
      .watchQuery<{
        getEquipmentsWithRepeatedInventoryNumber: IEquipmentsWithRepeatedInventoryNumberData[];
      }>({
        query: GET_ALL_EQUIPMENT_WITH_REPEATED_INVENTORY_NUMBER,
        variables: {
          ids: legalPersonIds || [],
        },
      })
      .valueChanges.pipe(
        map(({ data }) => data.getEquipmentsWithRepeatedInventoryNumber),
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
