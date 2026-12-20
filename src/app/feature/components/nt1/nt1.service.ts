import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Nt1 } from './nt1.queries';
import { CREATE_Nt1 } from './nt1.queries';
import { UPDATE_Nt1 } from './nt1.queries';
import { REMOVE_Nt1 } from './nt1.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { INt1 } from './interfaces/nt1.interface';
import { INt1Create } from './interfaces/nt1-create.interface';
import { INt1Update } from './interfaces/nt1-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Nt1Service {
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
  ): Observable<IPaginateOutDTO<INt1>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getNt1s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<INt1 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Nt1,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              nt1Receptions: IPaginateOutDTO<INt1>;
            }
          ).nt1Receptions.items[0];
        }),
      );
  }

  getNt1s(page: IPaginateDTO): Observable<IPaginateOutDTO<INt1>> {
    return this.apollo
      .watchQuery<{ nt1Receptions: IPaginateOutDTO<INt1> }>({
        query: GET_ALL_Nt1,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.nt1Receptions;
        }),
      );
  }
  createNt1(item: INt1Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Nt1,
      variables: { input: item },
    });
  }
  updateNt1(item: INt1Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Nt1,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateNt1: INt1;
            }
          ).updateNt1;
        }),
      );
  }
  deleteNt1(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Nt1,
      variables: { ids },
    });
  }
}
