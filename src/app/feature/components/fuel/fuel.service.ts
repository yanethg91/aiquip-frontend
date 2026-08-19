import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';

import { map, take } from 'rxjs';
import {
  CREATE_FUEL,
  GET_ALL_FUEL,
  GET_ALL_FUEL_TYPES,
  REMOVE_FUEL,
  UPDATE_FUEL,
} from './fuel.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IFuel } from './interfaces/fuel.interface';
import { IFuelCreate } from './interfaces/fuel-create.interface';
import { IFuelUpdate } from './interfaces/fuel-update.interface';
import { IFuelType } from './interfaces/fuel-type.interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class FuelService implements IServeData<IFuel> {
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
  ): Observable<IPaginateOutDTO<IFuel>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getFuels(page);
  }

  getFuels(page: IPaginateDTO): Observable<IPaginateOutDTO<IFuel>> {
    return this.apollo
      .watchQuery<{ getFuel: IPaginateOutDTO<IFuel> }>({
        query: GET_ALL_FUEL,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getFuel),
      );
  }

  getFuelTypes(): Observable<IFuelType[]> {
    return this.apollo
      .watchQuery<{ getFuelType: IPaginateOutDTO<IFuelType> }>({
        query: GET_ALL_FUEL_TYPES,
        variables: { page: { skip: 0, take: 100 } },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getFuelType.items),
      );
  }

  createFuel(fuel: IFuelCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_FUEL,
      variables: { input: fuel },
    });
  }

  updateFuel(fuel: IFuelUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_FUEL,
        variables: { input: fuel },
      })
      .pipe(
        take(1),
        map(() => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
          );
        }),
      );
  }

  deleteFuel(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_FUEL,
      variables: { ids },
    });
  }

  findOneResource(page: IPaginateDTO): Observable<IFuel | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_FUEL,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (data.data as { getFuel: IPaginateOutDTO<IFuel> }).getFuel
            .items[0];
        }),
      );
  }
}
