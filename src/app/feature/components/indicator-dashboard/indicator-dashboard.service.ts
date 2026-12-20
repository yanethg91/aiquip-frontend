import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_IndicatorDashboard } from './indicator-dashboard.queries';
import { CREATE_CreateIndicatorDashboard } from './indicator-dashboard.queries';
import { UPDATE_UpdateIndicatorDashboard } from './indicator-dashboard.queries';
import { REMOVE_DeleteIndicatorDashboard } from './indicator-dashboard.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IIndicatorDashboard } from './interfaces/indicator-dashboard.interface';
import { IIndicatorDashboardCreate } from './interfaces/indicator-dashboard-create.interface';
import { IIndicatorDashboardUpdate } from './interfaces/indicator-dashboard-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class IndicatorDashboardService {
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
  ): Observable<IPaginateOutDTO<IIndicatorDashboard>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getIndicatorDashboards(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IIndicatorDashboard | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_IndicatorDashboard,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              indicatorDashboards: IPaginateOutDTO<IIndicatorDashboard>;
            }
          ).indicatorDashboards.items[0];
        }),
      );
  }

  getIndicatorDashboards(page: IPaginateDTO): Observable<IPaginateOutDTO<IIndicatorDashboard>> {
    return this.apollo
      .watchQuery<{ indicatorDashboards: IPaginateOutDTO<IIndicatorDashboard> }>({
        query: GET_ALL_IndicatorDashboard,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.indicatorDashboards;
        }),
      );
  }

  createIndicatorDashboard(item: IIndicatorDashboardCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateIndicatorDashboard,
      variables: { input: item },
    });
  }

  updateIndicatorDashboard(item: IIndicatorDashboardUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateIndicatorDashboard,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateIndicatorDashboard: IIndicatorDashboard;
            }
          ).updateIndicatorDashboard;
        }),
      );
  }

  deleteIndicatorDashboard(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteIndicatorDashboard,
      variables: { ids },
    });
  }
}
