import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { GET_REQUESTS_FOR_TRANSFERS_DOWNGRADES } from './rftd.queries';
import { IRequestsForTransfersDowngrades } from './Interfaces/request-for-transfers-downgrades.interface';
import { Observable, map, take } from 'rxjs';
import { Apollo } from 'apollo-angular';

@Injectable()
export class RequestsForTransfersDowngradesService
  implements IServeData<IRequestsForTransfersDowngrades>
{
  constructor(private apollo: Apollo) {}
  findAllPagination(
    skip?: number | undefined,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IRequestsForTransfersDowngrades>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getRFTD(page);
  }

  getRFTD(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestsForTransfersDowngrades>> {
    return this.apollo
      .watchQuery<{
        getRequestsForTransfersDowngrades: IPaginateOutDTO<IRequestsForTransfersDowngrades>;
      }>({
        query: GET_REQUESTS_FOR_TRANSFERS_DOWNGRADES,
        variables: {
          paginationDto: page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              getRequestsForTransfersDowngrades: IPaginateOutDTO<IRequestsForTransfersDowngrades>;
            }
          ).getRequestsForTransfersDowngrades;
        }),
      );
  }
}
