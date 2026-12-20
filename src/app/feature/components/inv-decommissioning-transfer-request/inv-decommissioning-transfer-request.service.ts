import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvDecommissioningTransferRequest } from './inv-decommissioning-transfer-request.queries';
import { CREATE_CreateInvDecommissioningTransferRequest } from './inv-decommissioning-transfer-request.queries';
import { UPDATE_UpdateInvDecommissioningTransferRequest } from './inv-decommissioning-transfer-request.queries';
import { REMOVE_DeleteInvDecommissioningTransferRequest } from './inv-decommissioning-transfer-request.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvDecommissioningTransferRequest } from './interfaces/inv-decommissioning-transfer-request.interface';
import { IInvDecommissioningTransferRequestCreate } from './interfaces/inv-decommissioning-transfer-request-create.interface';
import { IInvDecommissioningTransferRequestUpdate } from './interfaces/inv-decommissioning-transfer-request-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvDecommissioningTransferRequestService {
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
  ): Observable<IPaginateOutDTO<IInvDecommissioningTransferRequest>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvDecommissioningTransferRequests(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvDecommissioningTransferRequest | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvDecommissioningTransferRequest,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invDecommissioningTransferRequestRecords: IPaginateOutDTO<IInvDecommissioningTransferRequest>;
            }
          ).invDecommissioningTransferRequestRecords.items[0];
        }),
      );
  }

  getInvDecommissioningTransferRequests(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvDecommissioningTransferRequest>> {
    return this.apollo
      .watchQuery<{ invDecommissioningTransferRequestRecords: IPaginateOutDTO<IInvDecommissioningTransferRequest> }>({
        query: GET_ALL_InvDecommissioningTransferRequest,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invDecommissioningTransferRequestRecords;
        }),
      );
  }

  createInvDecommissioningTransferRequest(item: IInvDecommissioningTransferRequestCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvDecommissioningTransferRequest,
      variables: { input: item },
    });
  }

  updateInvDecommissioningTransferRequest(item: IInvDecommissioningTransferRequestUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvDecommissioningTransferRequest,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvDecommissioningTransferRequest: IInvDecommissioningTransferRequest;
            }
          ).updateInvDecommissioningTransferRequest;
        }),
      );
  }

  deleteInvDecommissioningTransferRequest(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvDecommissioningTransferRequest,
      variables: { ids },
    });
  }
}
