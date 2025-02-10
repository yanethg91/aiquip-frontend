import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IUOM } from '@shared/interfaces/uom.interface';
import { FIND_ALL_PAGINATION_UOM } from '@shared/querys/uom.query';
import { Apollo } from 'apollo-angular';
import { Observable, map, take } from 'rxjs';

@Injectable()
export class UomService implements IServeData<IUOM> {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IUOM>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [{ key: 'uom.uomType', alias: 'uomType' }],
      searchFields,
      orSearchFields,
    };
    return this.getUom(page);
  }

  getUom(page: IPaginateDTO): Observable<IPaginateOutDTO<IUOM>> {
    return this.apollo
      .watchQuery<{ getUom: IPaginateOutDTO<IUOM> }>({
        query: FIND_ALL_PAGINATION_UOM,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getUom;
        }),
      );
  }
}
