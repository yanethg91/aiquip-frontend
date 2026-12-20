import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvWeeklyParalysis } from './inv-weekly-paralysis.queries';
import { CREATE_CreateInvWeeklyParalysis } from './inv-weekly-paralysis.queries';
import { UPDATE_UpdateInvWeeklyParalysis } from './inv-weekly-paralysis.queries';
import { REMOVE_DeleteInvWeeklyParalysis } from './inv-weekly-paralysis.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvWeeklyParalysis } from './interfaces/inv-weekly-paralysis.interface';
import { IInvWeeklyParalysisCreate } from './interfaces/inv-weekly-paralysis-create.interface';
import { IInvWeeklyParalysisUpdate } from './interfaces/inv-weekly-paralysis-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvWeeklyParalysisService {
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
  ): Observable<IPaginateOutDTO<IInvWeeklyParalysis>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvWeeklyParalysiss(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvWeeklyParalysis | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvWeeklyParalysis,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invWeeklyParalysisRecords: IPaginateOutDTO<IInvWeeklyParalysis>;
            }
          ).invWeeklyParalysisRecords.items[0];
        }),
      );
  }

  getInvWeeklyParalysiss(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvWeeklyParalysis>> {
    return this.apollo
      .watchQuery<{ invWeeklyParalysisRecords: IPaginateOutDTO<IInvWeeklyParalysis> }>({
        query: GET_ALL_InvWeeklyParalysis,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invWeeklyParalysisRecords;
        }),
      );
  }

  createInvWeeklyParalysis(item: IInvWeeklyParalysisCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvWeeklyParalysis,
      variables: { input: item },
    });
  }

  updateInvWeeklyParalysis(item: IInvWeeklyParalysisUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvWeeklyParalysis,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvWeeklyParalysis: IInvWeeklyParalysis;
            }
          ).updateInvWeeklyParalysis;
        }),
      );
  }

  deleteInvWeeklyParalysis(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvWeeklyParalysis,
      variables: { ids },
    });
  }
}
