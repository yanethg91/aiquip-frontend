import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_UtilizationC34 } from './utilization-c34.queries';
import { CREATE_CreateUtilizationC34 } from './utilization-c34.queries';
import { UPDATE_UpdateUtilizationC34 } from './utilization-c34.queries';
import { REMOVE_DeleteUtilizationC34 } from './utilization-c34.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IUtilizationC34 } from './interfaces/utilization-c34.interface';
import { IUtilizationC34Create } from './interfaces/utilization-c34-create.interface';
import { IUtilizationC34Update } from './interfaces/utilization-c34-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class UtilizationC34Service {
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
  ): Observable<IPaginateOutDTO<IUtilizationC34>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getUtilizationC34s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IUtilizationC34 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_UtilizationC34,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              utilizationC34Records: IPaginateOutDTO<IUtilizationC34>;
            }
          ).utilizationC34Records.items[0];
        }),
      );
  }

  getUtilizationC34s(page: IPaginateDTO): Observable<IPaginateOutDTO<IUtilizationC34>> {
    return this.apollo
      .watchQuery<{ utilizationC34Records: IPaginateOutDTO<IUtilizationC34> }>({
        query: GET_ALL_UtilizationC34,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.utilizationC34Records;
        }),
      );
  }

  createUtilizationC34(item: IUtilizationC34Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateUtilizationC34,
      variables: { input: item },
    });
  }

  updateUtilizationC34(item: IUtilizationC34Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateUtilizationC34,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateUtilizationC34: IUtilizationC34;
            }
          ).updateUtilizationC34;
        }),
      );
  }

  deleteUtilizationC34(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteUtilizationC34,
      variables: { ids },
    });
  }
}
