import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { map, Observable, take } from 'rxjs';
import { ITransferDowngradeTypes } from '@feature/components/transfer-downgrade-types/interfaces/transfer-downgrade-types.interface';
import {
  GET_ALL_TRANSFER_DOWNGRADE_TYPES,
  GET_ONE_TRANSFER_DOWNGRADE_TYPE,
  GET_TRANSFER_DOWNGRADE_TYPE_BY_NAME,
} from '@feature/components/transfer-downgrade-types/transfer-downgrade-types.queries';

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
        query: GET_TRANSFER_DOWNGRADE_TYPE_BY_NAME,
        variables: {
          name,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findTransferDowngradeTypeByName: ITransferDowngradeTypes;
            }
          ).findTransferDowngradeTypeByName;
        }),
      );
  }
}
