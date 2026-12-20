import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_BalanceModel1 } from './model1.queries';
import { CREATE_BalanceModel1 } from './model1.queries';
import { UPDATE_BalanceModel1 } from './model1.queries';
import { REMOVE_BalanceModel1 } from './model1.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IBalanceModel1 } from './interfaces/model1.interface';
import { IBalanceModel1Create } from './interfaces/model1-create.interface';
import { IBalanceModel1Update } from './interfaces/model1-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Model1Service {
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
  ): Observable<IPaginateOutDTO<IBalanceModel1>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getBalanceModel1s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IBalanceModel1 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_BalanceModel1,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              balanceModel1Records: IPaginateOutDTO<IBalanceModel1>;
            }
          ).balanceModel1Records.items[0];
        }),
      );
  }

  getBalanceModel1s(page: IPaginateDTO): Observable<IPaginateOutDTO<IBalanceModel1>> {
    return this.apollo
      .watchQuery<{ balanceModel1Records: IPaginateOutDTO<IBalanceModel1> }>({
        query: GET_ALL_BalanceModel1,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.balanceModel1Records;
        }),
      );
  }
  createBalanceModel1(item: IBalanceModel1Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_BalanceModel1,
      variables: { input: item },
    });
  }
  updateBalanceModel1(item: IBalanceModel1Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_BalanceModel1,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateBalanceModel1: IBalanceModel1;
            }
          ).updateBalanceModel1;
        }),
      );
  }
  deleteBalanceModel1(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_BalanceModel1,
      variables: { ids },
    });
  }
}
