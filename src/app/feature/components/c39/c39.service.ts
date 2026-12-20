import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_BalanceC39 } from './c39.queries';
import { CREATE_BalanceC39 } from './c39.queries';
import { UPDATE_BalanceC39 } from './c39.queries';
import { REMOVE_BalanceC39 } from './c39.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IBalanceC39 } from './interfaces/c39.interface';
import { IBalanceC39Create } from './interfaces/c39-create.interface';
import { IBalanceC39Update } from './interfaces/c39-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class C39Service {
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
  ): Observable<IPaginateOutDTO<IBalanceC39>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getBalanceC39s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IBalanceC39 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_BalanceC39,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              balanceC3901: IPaginateOutDTO<IBalanceC39>;
            }
          ).balanceC3901.items[0];
        }),
      );
  }

  getBalanceC39s(page: IPaginateDTO): Observable<IPaginateOutDTO<IBalanceC39>> {
    return this.apollo
      .watchQuery<{ balanceC3901: IPaginateOutDTO<IBalanceC39> }>({
        query: GET_ALL_BalanceC39,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.balanceC3901;
        }),
      );
  }
  deleteBalanceC39(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_BalanceC39,
      variables: { ids },
    });
  }
  createBalanceC39(item: IBalanceC39Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_BalanceC39,
      variables: { input: item },
    });
  }
  updateBalanceC39(item: IBalanceC39Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_BalanceC39,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateBalanceC39: IBalanceC39;
            }
          ).updateBalanceC39;
        }),
      );
  }
}
