import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvDepreciation } from './inv-depreciation.queries';
import { CREATE_CreateInvDepreciation } from './inv-depreciation.queries';
import { UPDATE_UpdateInvDepreciation } from './inv-depreciation.queries';
import { REMOVE_DeleteInvDepreciation } from './inv-depreciation.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvDepreciation } from './interfaces/inv-depreciation.interface';
import { IInvDepreciationCreate } from './interfaces/inv-depreciation-create.interface';
import { IInvDepreciationUpdate } from './interfaces/inv-depreciation-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvDepreciationService {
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
  ): Observable<IPaginateOutDTO<IInvDepreciation>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvDepreciations(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvDepreciation | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvDepreciation,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invDepreciationRecords: IPaginateOutDTO<IInvDepreciation>;
            }
          ).invDepreciationRecords.items[0];
        }),
      );
  }

  getInvDepreciations(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvDepreciation>> {
    return this.apollo
      .watchQuery<{ invDepreciationRecords: IPaginateOutDTO<IInvDepreciation> }>({
        query: GET_ALL_InvDepreciation,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invDepreciationRecords;
        }),
      );
  }

  createInvDepreciation(item: IInvDepreciationCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvDepreciation,
      variables: { input: item },
    });
  }

  updateInvDepreciation(item: IInvDepreciationUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvDepreciation,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvDepreciation: IInvDepreciation;
            }
          ).updateInvDepreciation;
        }),
      );
  }

  deleteInvDepreciation(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvDepreciation,
      variables: { ids },
    });
  }
}
