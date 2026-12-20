import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvDecommissioningRequest } from './inv-decommissioning-request.queries';
import { CREATE_CreateInvDecommissioningRequest } from './inv-decommissioning-request.queries';
import { UPDATE_UpdateInvDecommissioningRequest } from './inv-decommissioning-request.queries';
import { REMOVE_DeleteInvDecommissioningRequest } from './inv-decommissioning-request.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvDecommissioningRequest } from './interfaces/inv-decommissioning-request.interface';
import { IInvDecommissioningRequestCreate } from './interfaces/inv-decommissioning-request-create.interface';
import { IInvDecommissioningRequestUpdate } from './interfaces/inv-decommissioning-request-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvDecommissioningRequestService {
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
  ): Observable<IPaginateOutDTO<IInvDecommissioningRequest>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvDecommissioningRequests(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvDecommissioningRequest | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvDecommissioningRequest,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invDecommissioningRequestRecords: IPaginateOutDTO<IInvDecommissioningRequest>;
            }
          ).invDecommissioningRequestRecords.items[0];
        }),
      );
  }

  getInvDecommissioningRequests(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvDecommissioningRequest>> {
    return this.apollo
      .watchQuery<{ invDecommissioningRequestRecords: IPaginateOutDTO<IInvDecommissioningRequest> }>({
        query: GET_ALL_InvDecommissioningRequest,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invDecommissioningRequestRecords;
        }),
      );
  }

  createInvDecommissioningRequest(item: IInvDecommissioningRequestCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvDecommissioningRequest,
      variables: { input: item },
    });
  }

  updateInvDecommissioningRequest(item: IInvDecommissioningRequestUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvDecommissioningRequest,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvDecommissioningRequest: IInvDecommissioningRequest;
            }
          ).updateInvDecommissioningRequest;
        }),
      );
  }

  deleteInvDecommissioningRequest(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvDecommissioningRequest,
      variables: { ids },
    });
  }
}
