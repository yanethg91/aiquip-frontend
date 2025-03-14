import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, Observable } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  ICreateRequestsTechnicalDowngrades,
  IRequestsTechnicalDowngrades,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';
import {
  CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.queries';

@Injectable()
export class RequestsForTechnicalDowngradesService
  implements IServeData<IRequestsTechnicalDowngrades>
{
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IRequestsTechnicalDowngrades>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      select: [
        { key: 'requestsForTechnicalDowngrades.equipment', alias: 'equipment' },
        { key: 'requestsForTechnicalDowngrades.state', alias: 'state' },
        {
          key: 'requestsForTechnicalDowngrades.madeBy',
          alias: 'madeBy',
        },
        {
          key: 'requestsForTechnicalDowngrades.approvedBy',
          alias: 'approvedBy',
        },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.province', alias: 'province' },
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'classifier.country', alias: 'country' },
        { key: 'equipment.equipmentEngine', alias: 'equipmentEngine' },
      ],
      searchFields,
      orSearchFields,
    };
    return this.getRequestsForTechnicalDowngrades(page);
  }

  getRequestsForTechnicalDowngrades(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestsTechnicalDowngrades>> {
    return this.apollo
      .watchQuery<{
        getRequestsForTechnicalDowngrades: IPaginateOutDTO<IRequestsTechnicalDowngrades>;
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
              getRequestsForTechnicalDowngrades: IPaginateOutDTO<IRequestsTechnicalDowngrades>;
            }
          ).getRequestsForTechnicalDowngrades;
        }),
      );
  }

  createRequestForTechnicalDowngrade(
    createInput: ICreateRequestsTechnicalDowngrades,
  ) {
    return this.apollo.mutate({
      mutation: CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
      variables: {
        input: createInput,
      },
    });
  }

  deleteRequestsForTechnicalDowngrades(ids: string[]) {
    return this.apollo.mutate({
      mutation: DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
      variables: {
        ids: ids,
      },
    });
  }
}
