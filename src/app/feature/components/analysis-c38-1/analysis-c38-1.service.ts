import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_AnalysisC38_1 } from './analysis-c38-1.queries';
import { CREATE_CreateAnalysisC38_1 } from './analysis-c38-1.queries';
import { UPDATE_UpdateAnalysisC38_1 } from './analysis-c38-1.queries';
import { REMOVE_DeleteAnalysisC38_1 } from './analysis-c38-1.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IAnalysisC38_1 } from './interfaces/analysis-c38-1.interface';
import { IAnalysisC38_1Create } from './interfaces/analysis-c38-1-create.interface';
import { IAnalysisC38_1Update } from './interfaces/analysis-c38-1-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class AnalysisC38_1Service {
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
  ): Observable<IPaginateOutDTO<IAnalysisC38_1>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getAnalysisC38_1s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IAnalysisC38_1 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_AnalysisC38_1,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              analysisC38_1Records: IPaginateOutDTO<IAnalysisC38_1>;
            }
          ).analysisC38_1Records.items[0];
        }),
      );
  }

  getAnalysisC38_1s(page: IPaginateDTO): Observable<IPaginateOutDTO<IAnalysisC38_1>> {
    return this.apollo
      .watchQuery<{ analysisC38_1Records: IPaginateOutDTO<IAnalysisC38_1> }>({
        query: GET_ALL_AnalysisC38_1,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.analysisC38_1Records;
        }),
      );
  }

  createAnalysisC38_1(item: IAnalysisC38_1Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateAnalysisC38_1,
      variables: { input: item },
    });
  }

  updateAnalysisC38_1(item: IAnalysisC38_1Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateAnalysisC38_1,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateAnalysisC38_1: IAnalysisC38_1;
            }
          ).updateAnalysisC38_1;
        }),
      );
  }

  deleteAnalysisC38_1(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteAnalysisC38_1,
      variables: { ids },
    });
  }
}
