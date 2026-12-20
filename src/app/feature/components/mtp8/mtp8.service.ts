import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp8, CREATE_Mtp8 } from './mtp8.queries';
import { UPDATE_Mtp8 } from './mtp8.queries';
import { REMOVE_Mtp8 } from './mtp8.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp8 } from './interfaces/mtp8.interface';
import { IMtp8Create } from './interfaces/mtp8-create.interface';
import { IMtp8Update } from './interfaces/mtp8-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp8Service {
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
  ): Observable<IPaginateOutDTO<IMtp8>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp8s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp8 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp8,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp8SpareParts: IPaginateOutDTO<IMtp8>;
            }
          ).mtp8SpareParts.items[0];
        }),
      );
  }

  getMtp8s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp8>> {
    return this.apollo
      .watchQuery<{ mtp8SpareParts: IPaginateOutDTO<IMtp8> }>({
        query: GET_ALL_Mtp8,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp8SpareParts;
        }),
      );
  }
  createMtp8(item: IMtp8Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp8,
      variables: { input: item },
    });
  }
  updateMtp8(item: IMtp8Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp8,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp8: IMtp8;
            }
          ).updateMtp8;
        }),
      );
  }
  deleteMtp8(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp8,
      variables: { ids },
    });
  }
}
