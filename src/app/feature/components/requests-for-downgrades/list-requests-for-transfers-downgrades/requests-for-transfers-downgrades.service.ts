import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import {
  ICreateRequestsForTransfersDowngrades,
  IRequestsForTransfersDowngrades,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfers-downgrades.interface';
import { Observable, map } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
  CREATE_REQUEST_FOR_TRANSFER_DOWNGRADE,
  DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE,
  GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.queries';
import { IRequestForTransferDowngradesApprove } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';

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
      select: [
        { key: 'requestsForTransfersDowngrades.equipment', alias: 'equipment' },
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.province', alias: 'eqProvince' },
        { key: 'requestsForTransfersDowngrades.state', alias: 'state' },
        {
          key: 'requestsForTransfersDowngrades.downgradeType',
          alias: 'downgradeType',
        },
        {
          key: 'requestsForTransfersDowngrades.issuingLegalPerson',
          alias: 'issuingLegalPerson',
        },
        {
          key: 'requestsForTransfersDowngrades.receivingLegalPerson',
          alias: 'receivingLegalPerson',
        },

        { key: 'requestsForTransfersDowngrades.province', alias: 'province' },
      ],
      searchFields,
      orSearchFields,
    };
    return this.getRequestsForTransfersDowngrades(page);
  }

  getRequestsForTransfersDowngrades(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestsForTransfersDowngrades>> {
    return this.apollo
      .watchQuery<{
        getRequestsForTransfersDowngrades: IPaginateOutDTO<IRequestsForTransfersDowngrades>;
      }>({
        query: GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES,
        variables: {
          page,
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

  createRequestForTransferDowngrade(
    createInput: ICreateRequestsForTransfersDowngrades,
  ) {
    return this.apollo.mutate({
      mutation: CREATE_REQUEST_FOR_TRANSFER_DOWNGRADE,
      variables: {
        input: createInput,
      },
    });
  }

  approveRequestForTransferDowngrade(
    requestForTransfersDowngrades: IRequestForTransferDowngradesApprove,
  ) {
    return this.apollo.mutate({
      mutation: APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
      variables: {
        requestForTransfersDowngrades: requestForTransfersDowngrades,
      },
    });
  }

  deleteRequestsForTransfersDowngrades(ids: string[]) {
    return this.apollo.mutate({
      mutation: DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE,
      variables: {
        ids: ids,
      },
    });
  }
}
