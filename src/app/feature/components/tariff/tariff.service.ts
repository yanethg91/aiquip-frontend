import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_Tariff } from './tariff.queries';
import { CREATE_CreateTariff } from './tariff.queries';
import { UPDATE_UpdateTariff } from './tariff.queries';
import { REMOVE_DeleteTariff } from './tariff.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ITariff } from './interfaces/tariff.interface';
import { ITariffCreate } from './interfaces/tariff-create.interface';
import { ITariffUpdate } from './interfaces/tariff-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class TariffService {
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
  ): Observable<IPaginateOutDTO<ITariff>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getTariffs(page);
  }

  findOneResource(page: IPaginateDTO): Observable<ITariff | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Tariff,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              tariffRecords: IPaginateOutDTO<ITariff>;
            }
          ).tariffRecords.items[0];
        }),
      );
  }

  getTariffs(page: IPaginateDTO): Observable<IPaginateOutDTO<ITariff>> {
    return this.apollo
      .watchQuery<{ tariffRecords: IPaginateOutDTO<ITariff> }>({
        query: GET_ALL_Tariff,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.tariffRecords;
        }),
      );
  }

  createTariff(item: ITariffCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateTariff,
      variables: { input: item },
    });
  }

  updateTariff(item: ITariffUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateTariff,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateTariff: ITariff;
            }
          ).updateTariff;
        }),
      );
  }

  deleteTariff(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteTariff,
      variables: { ids },
    });
  }
}
