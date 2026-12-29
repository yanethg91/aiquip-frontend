import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  GET_ALL_Mtp10,
  CREATE_Mtp10,
  UPDATE_Mtp10,
  REMOVE_Mtp10,
  GET_MTP10_RG_CONTEXT,
} from './mtp10.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp10 } from './interfaces/mtp10.interface';
import { IMtp10Create } from './interfaces/mtp10-create.interface';
import { IMtp10Update } from './interfaces/mtp10-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp10Service {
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
  ): Observable<IPaginateOutDTO<IMtp10>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp10s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp10 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp10,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp10Warnings: IPaginateOutDTO<IMtp10>;
            }
          ).mtp10Warnings.items[0];
        }),
      );
  }

  getMtp10s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp10>> {
    return this.apollo
      .watchQuery<{ mtp10Warnings: IPaginateOutDTO<IMtp10> }>({
        query: GET_ALL_Mtp10,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp10Warnings;
        }),
      );
  }
  createMtp10(item: IMtp10Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp10,
      variables: { input: item },
    });
  }
  updateMtp10(item: IMtp10Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp10,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp10: IMtp10;
            }
          ).updateMtp10;
        }),
      );
  }
  deleteMtp10(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp10,
      variables: { ids },
    });
  }

  /** RF-MNT-12/13: contexto RG del aviso (RG previas, acumulado, 30 dias). */
  rgContext(mtp10Id: string | number): Observable<any> {
    return this.apollo
      .watchQuery({
        query: GET_MTP10_RG_CONTEXT,
        variables: { mtp10Id: String(mtp10Id) },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => (data.data as { mtp10RgContext: any }).mtp10RgContext),
      );
  }
}

