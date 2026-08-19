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
  CREATE_GREASE,
  GET_ALL_GREASE,
  GET_ALL_GREASE_TYPES,
  REMOVE_GREASE,
  UPDATE_GREASE,
} from './grease.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IGrease } from './interfaces/grease.interface';
import { IGreaseCreate } from './interfaces/grease-create.interface';
import { IGreaseUpdate } from './interfaces/grease-update.interface';
import { IGreaseType } from './interfaces/grease-type.interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class GreaseService implements IServeData<IGrease> {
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
  ): Observable<IPaginateOutDTO<IGrease>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getGreases(page);
  }

  getGreases(page: IPaginateDTO): Observable<IPaginateOutDTO<IGrease>> {
    return this.apollo
      .watchQuery<{ getGrease: IPaginateOutDTO<IGrease> }>({
        query: GET_ALL_GREASE,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getGrease),
      );
  }

  getGreaseTypes(): Observable<IGreaseType[]> {
    return this.apollo
      .watchQuery<{ getGreaseType: IPaginateOutDTO<IGreaseType> }>({
        query: GET_ALL_GREASE_TYPES,
        variables: { page: { skip: 0, take: 100 } },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getGreaseType.items),
      );
  }

  createGrease(grease: IGreaseCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_GREASE,
      variables: { input: grease },
    });
  }

  updateGrease(grease: IGreaseUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_GREASE,
        variables: { input: grease },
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

  deleteGrease(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_GREASE,
      variables: { ids },
    });
  }

  findOneResource(page: IPaginateDTO): Observable<IGrease | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_GREASE,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (data.data as { getGrease: IPaginateOutDTO<IGrease> }).getGrease
            .items[0];
        }),
      );
  }
}
