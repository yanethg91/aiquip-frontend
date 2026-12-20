import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp13, CREATE_Mtp13 } from './mtp13.queries';
import { UPDATE_Mtp13 } from './mtp13.queries';
import { REMOVE_Mtp13 } from './mtp13.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp13 } from './interfaces/mtp13.interface';
import { IMtp13Create } from './interfaces/mtp13-create.interface';
import { IMtp13Update } from './interfaces/mtp13-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp13Service {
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
  ): Observable<IPaginateOutDTO<IMtp13>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp13s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp13 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp13,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp13Records: IPaginateOutDTO<IMtp13>;
            }
          ).mtp13Records.items[0];
        }),
      );
  }

  getMtp13s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp13>> {
    return this.apollo
      .watchQuery<{ mtp13Records: IPaginateOutDTO<IMtp13> }>({
        query: GET_ALL_Mtp13,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp13Records;
        }),
      );
  }
  createMtp13(item: IMtp13Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp13,
      variables: { input: item },
    });
  }
  updateMtp13(item: IMtp13Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp13,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp13: IMtp13;
            }
          ).updateMtp13;
        }),
      );
  }
  deleteMtp13(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp13,
      variables: { ids },
    });
  }
}
