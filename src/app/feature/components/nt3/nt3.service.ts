import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Nt3 } from './nt3.queries';
import { CREATE_Nt3 } from './nt3.queries';
import { UPDATE_Nt3 } from './nt3.queries';
import { REMOVE_Nt3 } from './nt3.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { INt3 } from './interfaces/nt3.interface';
import { INt3Create } from './interfaces/nt3-create.interface';
import { INt3Update } from './interfaces/nt3-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Nt3Service {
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
  ): Observable<IPaginateOutDTO<INt3>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getNt3s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<INt3 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Nt3,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              nt3Registers: IPaginateOutDTO<INt3>;
            }
          ).nt3Registers.items[0];
        }),
      );
  }

  getNt3s(page: IPaginateDTO): Observable<IPaginateOutDTO<INt3>> {
    return this.apollo
      .watchQuery<{ nt3Registers: IPaginateOutDTO<INt3> }>({
        query: GET_ALL_Nt3,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.nt3Registers;
        }),
      );
  }
  createNt3(item: INt3Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Nt3,
      variables: { input: item },
    });
  }
  updateNt3(item: INt3Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Nt3,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateNt3: INt3;
            }
          ).updateNt3;
        }),
      );
  }
  deleteNt3(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Nt3,
      variables: { ids },
    });
  }
}
