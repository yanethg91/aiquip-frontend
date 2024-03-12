import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IProvince } from '@shared/interfaces/province.interface';
import { FIND_ALL_PAGINATION_PROVINCE } from '@shared/querys/province.query';
import { Apollo } from 'apollo-angular';
import { Observable, map, take } from 'rxjs';

@Injectable()
export class ProvinceService implements IServeData<IProvince> {
  constructor(
    private apollo: Apollo, // private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IProvince>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [],
      searchFields,
      orSearchFields,
    };
    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_PROVINCE,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getProvince: IPaginateOutDTO<IProvince>;
            }
          ).getProvince;
        }),
      );
  }
}
