import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_ReportConfig } from './report-config.queries';
import { CREATE_CreateReportConfig } from './report-config.queries';
import { UPDATE_UpdateReportConfig } from './report-config.queries';
import { REMOVE_DeleteReportConfig } from './report-config.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IReportConfig } from './interfaces/report-config.interface';
import { IReportConfigCreate } from './interfaces/report-config-create.interface';
import { IReportConfigUpdate } from './interfaces/report-config-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class ReportConfigService {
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
  ): Observable<IPaginateOutDTO<IReportConfig>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getReportConfigs(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IReportConfig | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_ReportConfig,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              reportConfigs: IPaginateOutDTO<IReportConfig>;
            }
          ).reportConfigs.items[0];
        }),
      );
  }

  getReportConfigs(page: IPaginateDTO): Observable<IPaginateOutDTO<IReportConfig>> {
    return this.apollo
      .watchQuery<{ reportConfigs: IPaginateOutDTO<IReportConfig> }>({
        query: GET_ALL_ReportConfig,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.reportConfigs;
        }),
      );
  }

  createReportConfig(item: IReportConfigCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateReportConfig,
      variables: { input: item },
    });
  }

  updateReportConfig(item: IReportConfigUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateReportConfig,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateReportConfig: IReportConfig;
            }
          ).updateReportConfig;
        }),
      );
  }

  deleteReportConfig(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteReportConfig,
      variables: { ids },
    });
  }
}
