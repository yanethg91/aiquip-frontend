import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_T4 } from './t4.queries';
import { CREATE_T4 } from './t4.queries';
import { UPDATE_T4 } from './t4.queries';
import { REMOVE_T4 } from './t4.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IT4 } from './interfaces/t4.interface';
import { IT4Create } from './interfaces/t4-create.interface';
import { IT4Update } from './interfaces/t4-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class T4Service {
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
  ): Observable<IPaginateOutDTO<IT4>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getT4s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IT4 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_T4,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              t4Tags: IPaginateOutDTO<IT4>;
            }
          ).t4Tags.items[0];
        }),
      );
  }

  getT4s(page: IPaginateDTO): Observable<IPaginateOutDTO<IT4>> {
    return this.apollo
      .watchQuery<{ t4Tags: IPaginateOutDTO<IT4> }>({
        query: GET_ALL_T4,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.t4Tags;
        }),
      );
  }
  createT4(item: IT4Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_T4,
      variables: { input: item },
    });
  }
  updateT4(item: IT4Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_T4,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateT4: IT4;
            }
          ).updateT4;
        }),
      );
  }
  deleteT4(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_T4,
      variables: { ids },
    });
  }
}
