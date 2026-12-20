import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvTransfer } from './inv-transfer.queries';
import { CREATE_CreateInvTransfer } from './inv-transfer.queries';
import { UPDATE_UpdateInvTransfer } from './inv-transfer.queries';
import { REMOVE_DeleteInvTransfer } from './inv-transfer.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvTransfer } from './interfaces/inv-transfer.interface';
import { IInvTransferCreate } from './interfaces/inv-transfer-create.interface';
import { IInvTransferUpdate } from './interfaces/inv-transfer-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvTransferService {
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
  ): Observable<IPaginateOutDTO<IInvTransfer>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvTransfers(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvTransfer | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvTransfer,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invTransferRecords: IPaginateOutDTO<IInvTransfer>;
            }
          ).invTransferRecords.items[0];
        }),
      );
  }

  getInvTransfers(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvTransfer>> {
    return this.apollo
      .watchQuery<{ invTransferRecords: IPaginateOutDTO<IInvTransfer> }>({
        query: GET_ALL_InvTransfer,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invTransferRecords;
        }),
      );
  }

  createInvTransfer(item: IInvTransferCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvTransfer,
      variables: { input: item },
    });
  }

  updateInvTransfer(item: IInvTransferUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvTransfer,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvTransfer: IInvTransfer;
            }
          ).updateInvTransfer;
        }),
      );
  }

  deleteInvTransfer(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvTransfer,
      variables: { ids },
    });
  }
}
