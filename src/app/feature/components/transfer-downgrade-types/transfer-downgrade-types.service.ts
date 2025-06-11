import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { catchError, map, Observable, of, take } from 'rxjs';
import {
  ILegalPersonParentOrganism,
  INacionDirectChild,
  ITransferDowngradeTypes,
} from '@feature/components/transfer-downgrade-types/interfaces/transfer-downgrade-types.interface';
import {
  CHECK_NACION_DIRECT_CHILD_BY_ID,
  FIND_WORKFLOW_STATUS_BY_TYPE_ID,
  GET_ALL_TRANSFER_DOWNGRADE_TYPES,
  GET_LEGAL_PERSON_PARENT_BY_ID,
  GET_ONE_TRANSFER_DOWNGRADE_TYPE,
  GET_REQUEST_FOR_DOWNGRADE_STATE_BY_NAME,
  GET_TECH_LOW_TYPE_BY_TYPE_ID,
} from '@feature/components/transfer-downgrade-types/transfer-downgrade-types.queries';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import { IDowngradeType } from '../inv-eq/unsubscribe/interfaces/related -with-downgrades-interface';

@Injectable()
export class TransferDowngradeTypesService
  implements IServeData<ITransferDowngradeTypes>
{
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ITransferDowngradeTypes>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getTransferDowngradeType(page);
  }

  getTransferDowngradeType(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<ITransferDowngradeTypes>> {
    return this.apollo
      .watchQuery<{
        getTransferDowngradeType: IPaginateOutDTO<ITransferDowngradeTypes>;
      }>({
        query: GET_ALL_TRANSFER_DOWNGRADE_TYPES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              getTransferDowngradeType: IPaginateOutDTO<ITransferDowngradeTypes>;
            }
          ).getTransferDowngradeType;
        }),
      );
  }

  findOneById(id: string) {
    return this.apollo
      .watchQuery({
        query: GET_ONE_TRANSFER_DOWNGRADE_TYPE,
        variables: {
          id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOne: ITransferDowngradeTypes;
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
          console.log('Data del backend: ', data.data);
          return (
            data.data as {
              findOneByTechLowName: ITransferDowngradeTypes;
            }
          ).findOneByTechLowName;
        }),
      );
  }

  findLegalPersonParentById(legalPersonId: string) {
    return this.apollo
      .watchQuery({
        query: GET_LEGAL_PERSON_PARENT_BY_ID,
        variables: {
          legalPersonId,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findLegalPersonOrganismParent: ILegalPersonParentOrganism;
            }
          ).findLegalPersonOrganismParent;
        }),
      );
  }

  checkDirectChildNacionById(id: string) {
    return this.apollo
      .watchQuery({
        query: CHECK_NACION_DIRECT_CHILD_BY_ID,
        variables: {
          id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              checkDirectChildNacionById: INacionDirectChild;
            }
          ).checkDirectChildNacionById;
        }),
      );
  }

  findOneWorkFlowByTypeId(typeId: number) {
    return this.apollo
      .watchQuery({
        query: FIND_WORKFLOW_STATUS_BY_TYPE_ID,
        variables: {
          typeId,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOneWorkflowStatusByTypeId: IWorkflowStatus;
            }
          ).findOneWorkflowStatusByTypeId;
        }),
      );
  }

  findOneTechLowTypeByTypeId(typeId: number) {
    return this.apollo
      .watchQuery({
        query: GET_TECH_LOW_TYPE_BY_TYPE_ID,
        variables: {
          typeId,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOneTechLowTypeByTypeId: IDowngradeType;
            }
          ).findOneTechLowTypeByTypeId;
        }),
      );
  }

  // findByTypeId(typeId: number): Observable<IDowngradeType | null> {
  //   return this.apollo
  //     .watchQuery({
  //       query: GET_TECH_LOW_TYPE_BY_TYPE_ID,
  //       variables: { typeId },
  //     })
  //     .valueChanges.pipe(
  //       take(1),
  //       map((data) => {
  //         const result = (
  //           data.data as { findOneTechLowTypeByTypeId: IDowngradeType }
  //         ).findOneTechLowTypeByTypeId;
  //         return result ?? null;
  //       }),
  //       catchError(() => of(null)),
  //     );
  // }
}
