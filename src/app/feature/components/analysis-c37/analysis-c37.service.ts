import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_AnalysisC37 } from './analysis-c37.queries';
import { CREATE_CreateAnalysisC37 } from './analysis-c37.queries';
import { UPDATE_UpdateAnalysisC37 } from './analysis-c37.queries';
import { REMOVE_DeleteAnalysisC37 } from './analysis-c37.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IAnalysisC37 } from './interfaces/analysis-c37.interface';
import { IAnalysisC37Create } from './interfaces/analysis-c37-create.interface';
import { IAnalysisC37Update } from './interfaces/analysis-c37-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class AnalysisC37Service {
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
  ): Observable<IPaginateOutDTO<IAnalysisC37>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getAnalysisC37s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IAnalysisC37 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_AnalysisC37,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              analysisC37Records: IPaginateOutDTO<IAnalysisC37>;
            }
          ).analysisC37Records.items[0];
        }),
      );
  }

  getAnalysisC37s(page: IPaginateDTO): Observable<IPaginateOutDTO<IAnalysisC37>> {
    return this.apollo
      .watchQuery<{ analysisC37Records: IPaginateOutDTO<IAnalysisC37> }>({
        query: GET_ALL_AnalysisC37,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.analysisC37Records;
        }),
      );
  }

  createAnalysisC37(item: IAnalysisC37Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateAnalysisC37,
      variables: { input: item },
    });
  }

  updateAnalysisC37(item: IAnalysisC37Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateAnalysisC37,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateAnalysisC37: IAnalysisC37;
            }
          ).updateAnalysisC37;
        }),
      );
  }

  deleteAnalysisC37(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteAnalysisC37,
      variables: { ids },
    });
  }
}
