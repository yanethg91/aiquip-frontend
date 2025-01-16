import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IRequestForDowngradeStates } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/interface/request-for-downgrade-states.interface';
import { Apollo } from 'apollo-angular';
import { map, Observable, take } from 'rxjs';
import {
  GET_ALL_REQUEST_FOR_DOWNGRADE_STATES,
  GET_ONE_REQUEST_FOR_DOWNGRADE_STATE,
  GET_REQUEST_FOR_DOWNGRADE_STATE_BY_NAME,
} from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.queries';

@Injectable()
export class RequestForDowngradeStatesService
  implements IServeData<IRequestForDowngradeStates>
{
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IRequestForDowngradeStates>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getRequestForDowngradeState(page);
  }

  getRequestForDowngradeState(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestForDowngradeStates>> {
    return this.apollo
      .watchQuery<{
        getRequestForDowngradeState: IPaginateOutDTO<IRequestForDowngradeStates>;
      }>({
        query: GET_ALL_REQUEST_FOR_DOWNGRADE_STATES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              getRequestForDowngradeState: IPaginateOutDTO<IRequestForDowngradeStates>;
            }
          ).getRequestForDowngradeState;
        }),
      );
  }

  findOneById(id: string) {
    return this.apollo
      .watchQuery({
        query: GET_ONE_REQUEST_FOR_DOWNGRADE_STATE,
        variables: {
          id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOne: IRequestForDowngradeStates;
            }
          ).findOne;
        }),
      );
  }

  findByName(name: string) {
    return this.apollo
      .watchQuery({
        query: GET_REQUEST_FOR_DOWNGRADE_STATE_BY_NAME,
        variables: {
          name,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findRequestForDowngradeStateByName: IRequestForDowngradeStates;
            }
          ).findRequestForDowngradeStateByName;
        }),
      );
  }
}
