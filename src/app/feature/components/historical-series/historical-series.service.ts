import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_HistoricalSeries } from './historical-series.queries';
import { CREATE_CreateHistoricalSeries } from './historical-series.queries';
import { UPDATE_UpdateHistoricalSeries } from './historical-series.queries';
import { REMOVE_DeleteHistoricalSeries } from './historical-series.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IHistoricalSeries } from './interfaces/historical-series.interface';
import { IHistoricalSeriesCreate } from './interfaces/historical-series-create.interface';
import { IHistoricalSeriesUpdate } from './interfaces/historical-series-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class HistoricalSeriesService {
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
  ): Observable<IPaginateOutDTO<IHistoricalSeries>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getHistoricalSeriess(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IHistoricalSeries | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_HistoricalSeries,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              historicalSeries: IPaginateOutDTO<IHistoricalSeries>;
            }
          ).historicalSeries.items[0];
        }),
      );
  }

  getHistoricalSeriess(page: IPaginateDTO): Observable<IPaginateOutDTO<IHistoricalSeries>> {
    return this.apollo
      .watchQuery<{ historicalSeries: IPaginateOutDTO<IHistoricalSeries> }>({
        query: GET_ALL_HistoricalSeries,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.historicalSeries;
        }),
      );
  }

  createHistoricalSeries(item: IHistoricalSeriesCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateHistoricalSeries,
      variables: { input: item },
    });
  }

  updateHistoricalSeries(item: IHistoricalSeriesUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateHistoricalSeries,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateHistoricalSeries: IHistoricalSeries;
            }
          ).updateHistoricalSeries;
        }),
      );
  }

  deleteHistoricalSeries(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteHistoricalSeries,
      variables: { ids },
    });
  }
}
