import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';

import { map, take } from 'rxjs';
import {
  CREATE_OIL,
  GET_ALL_OIL,
  GET_ALL_OIL_TYPES,
  REMOVE_OIL,
  UPDATE_OIL,
} from './oil.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IOil } from './interfaces/oil.interface';
import { IOilCreate } from './interfaces/oil-create.interface';
import { IOilUpdate } from './interfaces/oil-update.interface';
import { IOilType } from './interfaces/oil-type.interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class OilService implements IServeData<IOil> {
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
  ): Observable<IPaginateOutDTO<IOil>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getOils(page);
  }

  getOils(page: IPaginateDTO): Observable<IPaginateOutDTO<IOil>> {
    return this.apollo
      .watchQuery<{ getOil: IPaginateOutDTO<IOil> }>({
        query: GET_ALL_OIL,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getOil),
      );
  }

  getOilTypes(): Observable<IOilType[]> {
    return this.apollo
      .watchQuery<{ getOilType: IPaginateOutDTO<IOilType> }>({
        query: GET_ALL_OIL_TYPES,
        variables: { page: { skip: 0, take: 100 } },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getOilType.items),
      );
  }

  createOil(oil: {
    name: string;
    applicationType: string | undefined;
    oilTypeId: string;
    description: string | undefined;
    manufacturer: string | undefined;
    partNumber: string | undefined;
    viscosityGrade: string | undefined
  }): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_OIL,
      variables: { input: oil },
    });
  }

  updateOil(oil: IOilUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_OIL,
        variables: { input: oil },
      })
      .pipe(
        take(1),
        map(() => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
          );
        }),
      );
  }

  deleteOil(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_OIL,
      variables: { ids },
    });
  }

  findOneResource(page: IPaginateDTO): Observable<IOil | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_OIL,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (data.data as { getOil: IPaginateOutDTO<IOil> }).getOil
            .items[0];
        }),
      );
  }
}
