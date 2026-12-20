import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Mtp42, CREATE_Mtp42 } from './mtp4-2.queries';
import { UPDATE_Mtp42 } from './mtp4-2.queries';
import { REMOVE_Mtp42 } from './mtp4-2.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp42 } from './interfaces/mtp4-2.interface';
import { IMtp42Create } from './interfaces/mtp4-2-create.interface';
import { IMtp42Update } from './interfaces/mtp4-2-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp42Service {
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
  ): Observable<IPaginateOutDTO<IMtp42>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp42s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp42 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Mtp42,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp42Records: IPaginateOutDTO<IMtp42>;
            }
          ).mtp42Records.items[0];
        }),
      );
  }

  getMtp42s(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp42>> {
    return this.apollo
      .watchQuery<{ mtp42Records: IPaginateOutDTO<IMtp42> }>({
        query: GET_ALL_Mtp42,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp42Records;
        }),
      );
  }
  createMtp42(item: IMtp42Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Mtp42,
      variables: { input: item },
    });
  }
  updateMtp42(item: IMtp42Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Mtp42,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMtp42: IMtp42;
            }
          ).updateMtp42;
        }),
      );
  }
  deleteMtp42(ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Mtp42,
      variables: { ids },
    });
  }
}
