import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp12, CREATE_Mtp12 } from './mtp12.queries';
import { UPDATE_Mtp12 } from './mtp12.queries';
import { REMOVE_Mtp12 } from './mtp12.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp12 } from './interfaces/mtp12.interface';
import { IMtp12Create } from './interfaces/mtp12-create.interface';
import { IMtp12Update } from './interfaces/mtp12-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp12Service {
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
  ): Observable<IPaginateOutDTO<IMtp12>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp12s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp12 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp12,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp12Norms: IPaginateOutDTO<IMtp12>;
            }
          ).mtp12Norms.items[0];
        }),
      );
  }

  getMtp12s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp12>> {
    return this.apollo
      .watchQuery<{ mtp12Norms: IPaginateOutDTO<IMtp12> }>({
        query: GET_ALL_Mtp12,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp12Norms;
        }),
      );
  }
  createMtp12(item: IMtp12Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp12,
      variables: { input: item },
    });
  }
  updateMtp12(item: IMtp12Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp12,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp12: IMtp12;
            }
          ).updateMtp12;
        }),
      );
  }
  deleteMtp12(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp12,
      variables: { ids },
    });
  }
}
