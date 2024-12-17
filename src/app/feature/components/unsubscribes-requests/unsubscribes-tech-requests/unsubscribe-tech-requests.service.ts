import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IUnsubscribeTechRequest } from '@shared/interfaces/unsubscribe-tech-request.interface';
import { map, Observable, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { GET_ALL_UNSUBSCRIBE_TECH_REQUESTS } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/unsubscribe-tech-requests.querys';

@Injectable()
export class UnsubscribeTechRequestsService
  implements IServeData<IUnsubscribeTechRequest>
{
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
  ): Observable<IPaginateOutDTO<IUnsubscribeTechRequest>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    return this.getUnsubscribeTechRequests(page);
  }

  getUnsubscribeTechRequests(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IUnsubscribeTechRequest>> {
    return this.apollo
      .watchQuery<{
        getUnsubscribeTechRequests: IPaginateOutDTO<IUnsubscribeTechRequest>;
      }>({
        query: GET_ALL_UNSUBSCRIBE_TECH_REQUESTS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getUnsubscribeTechRequests;
        }),
      );
  }
}
