import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, Observable, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IRequestsForTechnicalDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';
import {
  CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.queries';

@Injectable()
export class RequestsForTechnicalDowngradesService
  implements IServeData<IRequestsForTechnicalDowngrades>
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
  ): Observable<IPaginateOutDTO<IRequestsForTechnicalDowngrades>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    return this.getRequestsForTechnicalDowngrades(page);
  }

  getRequestsForTechnicalDowngrades(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestsForTechnicalDowngrades>> {
    return this.apollo
      .watchQuery<{
        getRequestsForTechnicalDowngrades: IPaginateOutDTO<IRequestsForTechnicalDowngrades>;
      }>({
        query: GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              getRequestsForTechnicalDowngrades: IPaginateOutDTO<IRequestsForTechnicalDowngrades>;
            }
          ).getRequestsForTechnicalDowngrades;
        }),
      );
  }

  createRequestForTechnicalDowngrade(
    createInput: IRequestsForTechnicalDowngrades,
  ) {
    return this.apollo.mutate({
      mutation: CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
      variables: {
        input: createInput,
      },
    });
  }
}
