import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_FuelConsumption } from './fuel-consumption.queries';
import { CREATE_CreateFuelConsumption } from './fuel-consumption.queries';
import { UPDATE_UpdateFuelConsumption } from './fuel-consumption.queries';
import { REMOVE_DeleteFuelConsumption } from './fuel-consumption.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IFuelConsumption } from './interfaces/fuel-consumption.interface';
import { IFuelConsumptionCreate } from './interfaces/fuel-consumption-create.interface';
import { IFuelConsumptionUpdate } from './interfaces/fuel-consumption-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class FuelConsumptionService {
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
  ): Observable<IPaginateOutDTO<IFuelConsumption>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getFuelConsumptions(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IFuelConsumption | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_FuelConsumption,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              fuelConsumptionRecords: IPaginateOutDTO<IFuelConsumption>;
            }
          ).fuelConsumptionRecords.items[0];
        }),
      );
  }

  getFuelConsumptions(page: IPaginateDTO): Observable<IPaginateOutDTO<IFuelConsumption>> {
    return this.apollo
      .watchQuery<{ fuelConsumptionRecords: IPaginateOutDTO<IFuelConsumption> }>({
        query: GET_ALL_FuelConsumption,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.fuelConsumptionRecords;
        }),
      );
  }

  createFuelConsumption(item: IFuelConsumptionCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateFuelConsumption,
      variables: { input: item },
    });
  }

  updateFuelConsumption(item: IFuelConsumptionUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateFuelConsumption,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateFuelConsumption: IFuelConsumption;
            }
          ).updateFuelConsumption;
        }),
      );
  }

  deleteFuelConsumption(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteFuelConsumption,
      variables: { ids },
    });
  }
}
