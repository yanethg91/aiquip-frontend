import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_AnalysisC35 } from './analysis-c35.queries';
import { CREATE_CreateAnalysisC35 } from './analysis-c35.queries';
import { UPDATE_UpdateAnalysisC35 } from './analysis-c35.queries';
import { REMOVE_DeleteAnalysisC35 } from './analysis-c35.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IAnalysisC35 } from './interfaces/analysis-c35.interface';
import { IAnalysisC35Create } from './interfaces/analysis-c35-create.interface';
import { IAnalysisC35Update } from './interfaces/analysis-c35-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class AnalysisC35Service {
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
  ): Observable<IPaginateOutDTO<IAnalysisC35>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getAnalysisC35s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IAnalysisC35 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_AnalysisC35,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              analysisC35Records: IPaginateOutDTO<IAnalysisC35>;
            }
          ).analysisC35Records.items[0];
        }),
      );
  }

  getAnalysisC35s(page: IPaginateDTO): Observable<IPaginateOutDTO<IAnalysisC35>> {
    return this.apollo
      .watchQuery<{ analysisC35Records: IPaginateOutDTO<IAnalysisC35> }>({
        query: GET_ALL_AnalysisC35,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.analysisC35Records;
        }),
      );
  }

  createAnalysisC35(item: IAnalysisC35Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateAnalysisC35,
      variables: { input: item },
    });
  }

  updateAnalysisC35(item: IAnalysisC35Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateAnalysisC35,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateAnalysisC35: IAnalysisC35;
            }
          ).updateAnalysisC35;
        }),
      );
  }

  deleteAnalysisC35(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteAnalysisC35,
      variables: { ids },
    });
  }
}
