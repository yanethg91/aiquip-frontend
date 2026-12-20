import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_AnalysisC38_2 } from './analysis-c38-2.queries';
import { CREATE_CreateAnalysisC38_2 } from './analysis-c38-2.queries';
import { UPDATE_UpdateAnalysisC38_2 } from './analysis-c38-2.queries';
import { REMOVE_DeleteAnalysisC38_2 } from './analysis-c38-2.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IAnalysisC38_2 } from './interfaces/analysis-c38-2.interface';
import { IAnalysisC38_2Create } from './interfaces/analysis-c38-2-create.interface';
import { IAnalysisC38_2Update } from './interfaces/analysis-c38-2-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class AnalysisC38_2Service {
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
  ): Observable<IPaginateOutDTO<IAnalysisC38_2>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getAnalysisC38_2s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IAnalysisC38_2 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_AnalysisC38_2,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              analysisC38_2Records: IPaginateOutDTO<IAnalysisC38_2>;
            }
          ).analysisC38_2Records.items[0];
        }),
      );
  }

  getAnalysisC38_2s(page: IPaginateDTO): Observable<IPaginateOutDTO<IAnalysisC38_2>> {
    return this.apollo
      .watchQuery<{ analysisC38_2Records: IPaginateOutDTO<IAnalysisC38_2> }>({
        query: GET_ALL_AnalysisC38_2,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.analysisC38_2Records;
        }),
      );
  }

  createAnalysisC38_2(item: IAnalysisC38_2Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateAnalysisC38_2,
      variables: { input: item },
    });
  }

  updateAnalysisC38_2(item: IAnalysisC38_2Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateAnalysisC38_2,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateAnalysisC38_2: IAnalysisC38_2;
            }
          ).updateAnalysisC38_2;
        }),
      );
  }

  deleteAnalysisC38_2(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteAnalysisC38_2,
      variables: { ids },
    });
  }
}
