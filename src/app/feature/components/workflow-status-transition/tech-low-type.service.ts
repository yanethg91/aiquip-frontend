import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { catchError, map, Observable, of, take } from 'rxjs';
import {
  GET_ALL_TECH_LOW_TYPES,
  GET_ALL_TECH_LOW_TYPES_WITHOUT_PAGINATION,
  GET_TECH_LOW_TYPE_BY_TYPE_ID,
} from '@feature/components/workflow-status-transition/tech-low-type.queries';
import { Injectable } from '@angular/core';
import { IDowngradeType } from '../inv-eq/unsubscribe/interfaces/related -with-downgrades-interface';

@Injectable()
export class TechLowTypeService implements IServeData<ITechLowType> {
  constructor(
    private apollo: Apollo,
    private readonly snackService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ITechLowType>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.findTechLowTypes(page);
  }

  findAll() {
    return this.apollo
      .watchQuery<{ findAllTechLowType: ITechLowType[] }>({
        query: GET_ALL_TECH_LOW_TYPES_WITHOUT_PAGINATION,
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllTechLowType;
        }),
      );
  }

  findTechLowTypes(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<ITechLowType>> {
    return this.apollo
      .watchQuery<{
        findAllPaginatedTechLowTypes: IPaginateOutDTO<ITechLowType>;
      }>({
        query: GET_ALL_TECH_LOW_TYPES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllPaginatedTechLowTypes;
        }),
      );
  }

  findTechLowTypesFullData(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IDowngradeType>> {
    return this.apollo
      .watchQuery<{
        findAllPaginatedTechLowTypes: IPaginateOutDTO<IDowngradeType>;
      }>({
        query: GET_ALL_TECH_LOW_TYPES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllPaginatedTechLowTypes;
        }),
      );
  }

  findByTypeId(typeId: number): Observable<IDowngradeType | null> {
    return this.apollo
      .watchQuery({
        query: GET_TECH_LOW_TYPE_BY_TYPE_ID,
        variables: { typeId },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          const result = (
            data.data as { findOneTechLowTypeByTypeId: IDowngradeType }
          ).findOneTechLowTypeByTypeId;
          return result ?? null;
        }),
        catchError(() => of(null)),
      );
  }
}
