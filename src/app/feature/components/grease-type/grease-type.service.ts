import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { map, take } from 'rxjs/operators';
import {
  GET_ALL_GREASE_TYPE,
  CREATE_GREASE_TYPE,
  UPDATE_GREASE_TYPE,
  REMOVE_GREASE_TYPE,
} from './grease-type.queries';
import { IGreaseType } from './interface/grease-type.interface';
import { IGreaseTypeCreate } from './interface/grease-type-create.interface';
import { IGreaseTypeUpdate } from './interface/grease-type-update.interface';

@Injectable()
export class GreaseTypeService implements IServeData<IGreaseType> {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number,
    sortField?: ISorting,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IGreaseType>> {
    const page: IPaginateDTO = { skip, take, sortField, searchFields, orSearchFields };
    return this.getGreaseTypes(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IGreaseType | undefined> {
    return this.apollo.watchQuery({ query: GET_ALL_GREASE_TYPE, variables: { page } })
      .valueChanges.pipe(take(1), map(
        (data) => (data.data as { getGreaseType: IPaginateOutDTO<IGreaseType> }).getGreaseType.items[0],
      ));
  }

  private getGreaseTypes(page: IPaginateDTO): Observable<IPaginateOutDTO<IGreaseType>> {
    return this.apollo.watchQuery<{ getGreaseType: IPaginateOutDTO<IGreaseType> }>(
      { query: GET_ALL_GREASE_TYPE, variables: { page } },
    ).valueChanges.pipe(take(1), map((data) => data.data.getGreaseType));
  }

  createGreaseType(input: IGreaseTypeCreate): Observable<unknown> {
    return this.apollo.mutate({ mutation: CREATE_GREASE_TYPE, variables: { input } });
  }

  updateGreaseType(input: IGreaseTypeUpdate): Observable<unknown> {
    return this.apollo.mutate({ mutation: UPDATE_GREASE_TYPE, variables: { input } });
  }

  deleteGreaseType(ids: string[]) {
    return this.apollo.mutate({ mutation: REMOVE_GREASE_TYPE, variables: { ids } });
  }
}
