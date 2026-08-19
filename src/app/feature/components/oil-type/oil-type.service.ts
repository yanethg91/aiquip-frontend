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
  GET_ALL_OIL_TYPE,
  CREATE_OIL_TYPE,
  UPDATE_OIL_TYPE,
  REMOVE_OIL_TYPE,
} from './oil-type.queries';
import { IOilType } from './interface/oil-type.interface';
import { IOilTypeCreate } from './interface/oil-type-create.interface';
import { IOilTypeUpdate } from './interface/oil-type-update.interface';

@Injectable()
export class OilTypeService implements IServeData<IOilType> {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number,
    sortField?: ISorting,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IOilType>> {
    const page: IPaginateDTO = { skip, take, sortField, searchFields, orSearchFields };
    return this.getOilTypes(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IOilType | undefined> {
    return this.apollo.watchQuery({ query: GET_ALL_OIL_TYPE, variables: { page } })
      .valueChanges.pipe(take(1), map(
        (data) => (data.data as { getOilType: IPaginateOutDTO<IOilType> }).getOilType.items[0],
      ));
  }

  private getOilTypes(page: IPaginateDTO): Observable<IPaginateOutDTO<IOilType>> {
    return this.apollo.watchQuery<{ getOilType: IPaginateOutDTO<IOilType> }>(
      { query: GET_ALL_OIL_TYPE, variables: { page } },
    ).valueChanges.pipe(take(1), map((data) => data.data.getOilType));
  }

  createOilType(input: IOilTypeCreate): Observable<unknown> {
    return this.apollo.mutate({ mutation: CREATE_OIL_TYPE, variables: { input } });
  }

  updateOilType(input: IOilTypeUpdate): Observable<unknown> {
    return this.apollo.mutate({ mutation: UPDATE_OIL_TYPE, variables: { input } });
  }

  deleteOilType(ids: string[]) {
    return this.apollo.mutate({ mutation: REMOVE_OIL_TYPE, variables: { ids } });
  }
}
