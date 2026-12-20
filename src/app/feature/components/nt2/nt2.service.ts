import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Nt2 } from './nt2.queries';
import { CREATE_Nt2 } from './nt2.queries';
import { UPDATE_Nt2 } from './nt2.queries';
import { REMOVE_Nt2 } from './nt2.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { INt2 } from './interfaces/nt2.interface';
import { INt2Create } from './interfaces/nt2-create.interface';
import { INt2Update } from './interfaces/nt2-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Nt2Service {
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
  ): Observable<IPaginateOutDTO<INt2>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getNt2s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<INt2 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Nt2,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              nt2WorkOrders: IPaginateOutDTO<INt2>;
            }
          ).nt2WorkOrders.items[0];
        }),
      );
  }

  getNt2s(page: IPaginateDTO): Observable<IPaginateOutDTO<INt2>> {
    return this.apollo
      .watchQuery<{ nt2WorkOrders: IPaginateOutDTO<INt2> }>({
        query: GET_ALL_Nt2,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.nt2WorkOrders;
        }),
      );
  }
  createNt2(item: INt2Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Nt2,
      variables: { input: item },
    });
  }
  updateNt2(item: INt2Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Nt2,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateNt2: INt2;
            }
          ).updateNt2;
        }),
      );
  }
  deleteNt2(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Nt2,
      variables: { ids },
    });
  }
}
