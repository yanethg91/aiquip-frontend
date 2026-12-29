import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp6, CREATE_Mtp6 } from './mtp6.queries';
import { UPDATE_Mtp6 } from './mtp6.queries';
import { REMOVE_Mtp6, GET_RG_VENCIDAS } from './mtp6.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp6, IRgVencida } from './interfaces/mtp6.interface';
import { IMtp6Create } from './interfaces/mtp6-create.interface';
import { IMtp6Update } from './interfaces/mtp6-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp6Service {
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
  ): Observable<IPaginateOutDTO<IMtp6>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp6s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp6 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp6,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp6Records: IPaginateOutDTO<IMtp6>;
            }
          ).mtp6Records.items[0];
        }),
      );
  }

  getMtp6s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp6>> {
    return this.apollo
      .watchQuery<{ mtp6Records: IPaginateOutDTO<IMtp6> }>({
        query: GET_ALL_Mtp6,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp6Records;
        }),
      );
  }
  /** RF-MNT-18: estimado de la próxima RG y vencidas por semestre. */
  rgVencidas(year: string, semestre: number): Observable<IRgVencida[]> {
    return this.apollo
      .watchQuery<{ rgVencidas: IRgVencida[] }>({
        query: GET_RG_VENCIDAS,
        variables: { semestre, year },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.rgVencidas ?? []),
      );
  }

  createMtp6(item: IMtp6Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp6,
      variables: { input: item },
    });
  }
  updateMtp6(item: IMtp6Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp6,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp6: IMtp6;
            }
          ).updateMtp6;
        }),
      );
  }
  deleteMtp6(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp6,
      variables: { ids },
    });
  }
}
