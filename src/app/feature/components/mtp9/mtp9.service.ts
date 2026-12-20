import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp9, CREATE_Mtp9 } from './mtp9.queries';
import { UPDATE_Mtp9 } from './mtp9.queries';
import { REMOVE_Mtp9 } from './mtp9.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp9 } from './interfaces/mtp9.interface';
import { IMtp9Create } from './interfaces/mtp9-create.interface';
import { IMtp9Update } from './interfaces/mtp9-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp9Service {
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
  ): Observable<IPaginateOutDTO<IMtp9>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp9s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp9 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp9,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp9Reports: IPaginateOutDTO<IMtp9>;
            }
          ).mtp9Reports.items[0];
        }),
      );
  }

  getMtp9s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp9>> {
    return this.apollo
      .watchQuery<{ mtp9Reports: IPaginateOutDTO<IMtp9> }>({
        query: GET_ALL_Mtp9,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp9Reports;
        }),
      );
  }
  createMtp9(item: IMtp9Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp9,
      variables: { input: item },
    });
  }
  updateMtp9(item: IMtp9Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp9,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp9: IMtp9;
            }
          ).updateMtp9;
        }),
      );
  }
  deleteMtp9(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp9,
      variables: { ids },
    });
  }
}
