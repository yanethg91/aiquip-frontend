import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_BalanceModel2 } from './model2.queries';
import { CREATE_BalanceModel2 } from './model2.queries';
import { UPDATE_BalanceModel2 } from './model2.queries';
import { REMOVE_BalanceModel2 } from './model2.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IBalanceModel2 } from './interfaces/model2.interface';
import { IBalanceModel2Create } from './interfaces/model2-create.interface';
import { IBalanceModel2Update } from './interfaces/model2-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Model2Service {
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
  ): Observable<IPaginateOutDTO<IBalanceModel2>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getBalanceModel2s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IBalanceModel2 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_BalanceModel2,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              balanceModel2Records: IPaginateOutDTO<IBalanceModel2>;
            }
          ).balanceModel2Records.items[0];
        }),
      );
  }

  getBalanceModel2s(page: IPaginateDTO): Observable<IPaginateOutDTO<IBalanceModel2>> {
    return this.apollo
      .watchQuery<{ balanceModel2Records: IPaginateOutDTO<IBalanceModel2> }>({
        query: GET_ALL_BalanceModel2,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.balanceModel2Records;
        }),
      );
  }
  createBalanceModel2(item: IBalanceModel2Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_BalanceModel2,
      variables: { input: item },
    });
  }
  updateBalanceModel2(item: IBalanceModel2Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_BalanceModel2,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateBalanceModel2: IBalanceModel2;
            }
          ).updateBalanceModel2;
        }),
      );
  }
  deleteBalanceModel2(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_BalanceModel2,
      variables: { ids },
    });
  }
}
