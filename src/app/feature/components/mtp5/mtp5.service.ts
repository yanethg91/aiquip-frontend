import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp5, CREATE_Mtp5 } from './mtp5.queries';
import { UPDATE_Mtp5 } from './mtp5.queries';
import { REMOVE_Mtp5 } from './mtp5.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp5 } from './interfaces/mtp5.interface';
import { IMtp5Create } from './interfaces/mtp5-create.interface';
import { IMtp5Update } from './interfaces/mtp5-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp5Service {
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
  ): Observable<IPaginateOutDTO<IMtp5>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp5s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp5 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp5,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp5Aggregates: IPaginateOutDTO<IMtp5>;
            }
          ).mtp5Aggregates.items[0];
        }),
      );
  }

  getMtp5s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp5>> {
    return this.apollo
      .watchQuery<{ mtp5Aggregates: IPaginateOutDTO<IMtp5> }>({
        query: GET_ALL_Mtp5,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp5Aggregates;
        }),
      );
  }
  createMtp5(item: IMtp5Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp5,
      variables: { input: item },
    });
  }
  updateMtp5(item: IMtp5Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp5,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp5: IMtp5;
            }
          ).updateMtp5;
        }),
      );
  }
  deleteMtp5(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp5,
      variables: { ids },
    });
  }
}
