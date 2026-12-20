import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Nt4 } from './nt4.queries';
import { CREATE_Nt4 } from './nt4.queries';
import { UPDATE_Nt4 } from './nt4.queries';
import { REMOVE_Nt4 } from './nt4.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { INt4 } from './interfaces/nt4.interface';
import { INt4Create } from './interfaces/nt4-create.interface';
import { INt4Update } from './interfaces/nt4-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Nt4Service {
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
  ): Observable<IPaginateOutDTO<INt4>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getNt4s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<INt4 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Nt4,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              nt4ProductionOrders: IPaginateOutDTO<INt4>;
            }
          ).nt4ProductionOrders.items[0];
        }),
      );
  }

  getNt4s(page: IPaginateDTO): Observable<IPaginateOutDTO<INt4>> {
    return this.apollo
      .watchQuery<{ nt4ProductionOrders: IPaginateOutDTO<INt4> }>({
        query: GET_ALL_Nt4,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.nt4ProductionOrders;
        }),
      );
  }
  createNt4(item: INt4Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Nt4,
      variables: { input: item },
    });
  }
  updateNt4(item: INt4Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Nt4,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateNt4: INt4;
            }
          ).updateNt4;
        }),
      );
  }
  deleteNt4(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Nt4,
      variables: { ids },
    });
  }
}
