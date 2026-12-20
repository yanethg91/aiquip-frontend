import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_TireBattery } from './tire-battery.queries';
import { CREATE_CreateTireBattery } from './tire-battery.queries';
import { UPDATE_UpdateTireBattery } from './tire-battery.queries';
import { REMOVE_DeleteTireBattery } from './tire-battery.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ITireBattery } from './interfaces/tire-battery.interface';
import { ITireBatteryCreate } from './interfaces/tire-battery-create.interface';
import { ITireBatteryUpdate } from './interfaces/tire-battery-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class TireBatteryService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ITireBattery>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getTireBatterys(page);
  }

  findOneResource(page: IPaginateDTO): Observable<ITireBattery | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_TireBattery,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              tireBatteryRecords: IPaginateOutDTO<ITireBattery>;
            }
          ).tireBatteryRecords.items[0];
        }),
      );
  }

  getTireBatterys(page: IPaginateDTO): Observable<IPaginateOutDTO<ITireBattery>> {
    return this.apollo
      .watchQuery<{ tireBatteryRecords: IPaginateOutDTO<ITireBattery> }>({
        query: GET_ALL_TireBattery,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.tireBatteryRecords;
        }),
      );
  }

  createTireBattery(item: ITireBatteryCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateTireBattery,
      variables: { input: item },
    });
  }

  updateTireBattery(item: ITireBatteryUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateTireBattery,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateTireBattery: ITireBattery;
            }
          ).updateTireBattery;
        }),
      );
  }

  deleteTireBattery(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteTireBattery,
      variables: { ids },
    });
  }
}
