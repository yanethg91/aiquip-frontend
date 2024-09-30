import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, throwError } from 'rxjs';
import { GET_ALL_EQUIPMENT_REPORT415 } from '@feature/components/reports/report415/report415-queries';
import { catchError } from 'rxjs/operators';
import { IReport415Data } from '@feature/components/reports/report415/auxiliar/report415-interface';

@Injectable({
  providedIn: 'root',
})
export class Report415Service {
  constructor(private apollo: Apollo) {}
  findAllPagination(legalPersonIds: string[] | null) {
    return this.apollo
      .watchQuery<{
        getEquipmentsReport415: IReport415Data[];
      }>({
        query: GET_ALL_EQUIPMENT_REPORT415,
        variables: {
          ids: legalPersonIds || [],
        },
      })
      .valueChanges.pipe(
        map(({ data }) => data.getEquipmentsReport415),
        catchError((err) => {
          console.log('Error: ', err);
          return throwError(() => err);
        }),
      );
  }
}
