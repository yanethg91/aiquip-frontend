import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp11, CREATE_Mtp11 } from './mtp11.queries';
import { UPDATE_Mtp11 } from './mtp11.queries';
import { REMOVE_Mtp11 } from './mtp11.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp11 } from './interfaces/mtp11.interface';
import { IMtp11Create } from './interfaces/mtp11-create.interface';
import { IMtp11Update } from './interfaces/mtp11-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp11Service {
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
  ): Observable<IPaginateOutDTO<IMtp11>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp11s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp11 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp11,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp11Logbook: IPaginateOutDTO<IMtp11>;
            }
          ).mtp11Logbook.items[0];
        }),
      );
  }

  getMtp11s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp11>> {
    return this.apollo
      .watchQuery<{ mtp11Logbook: IPaginateOutDTO<IMtp11> }>({
        query: GET_ALL_Mtp11,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp11Logbook;
        }),
      );
  }
  createMtp11(item: IMtp11Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp11,
      variables: { input: item },
    });
  }
  updateMtp11(item: IMtp11Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp11,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp11: IMtp11;
            }
          ).updateMtp11;
        }),
      );
  }
  deleteMtp11(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp11,
      variables: { ids },
    });
  }
}
