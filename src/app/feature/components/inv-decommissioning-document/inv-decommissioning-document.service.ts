import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvDecommissioningDocument } from './inv-decommissioning-document.queries';
import { CREATE_CreateInvDecommissioningDocument } from './inv-decommissioning-document.queries';
import { UPDATE_UpdateInvDecommissioningDocument } from './inv-decommissioning-document.queries';
import { REMOVE_DeleteInvDecommissioningDocument } from './inv-decommissioning-document.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvDecommissioningDocument } from './interfaces/inv-decommissioning-document.interface';
import { IInvDecommissioningDocumentCreate } from './interfaces/inv-decommissioning-document-create.interface';
import { IInvDecommissioningDocumentUpdate } from './interfaces/inv-decommissioning-document-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvDecommissioningDocumentService {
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
  ): Observable<IPaginateOutDTO<IInvDecommissioningDocument>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvDecommissioningDocuments(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvDecommissioningDocument | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvDecommissioningDocument,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invDecommissioningDocumentRecords: IPaginateOutDTO<IInvDecommissioningDocument>;
            }
          ).invDecommissioningDocumentRecords.items[0];
        }),
      );
  }

  getInvDecommissioningDocuments(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvDecommissioningDocument>> {
    return this.apollo
      .watchQuery<{ invDecommissioningDocumentRecords: IPaginateOutDTO<IInvDecommissioningDocument> }>({
        query: GET_ALL_InvDecommissioningDocument,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invDecommissioningDocumentRecords;
        }),
      );
  }

  createInvDecommissioningDocument(item: IInvDecommissioningDocumentCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvDecommissioningDocument,
      variables: { input: item },
    });
  }

  updateInvDecommissioningDocument(item: IInvDecommissioningDocumentUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvDecommissioningDocument,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvDecommissioningDocument: IInvDecommissioningDocument;
            }
          ).updateInvDecommissioningDocument;
        }),
      );
  }

  deleteInvDecommissioningDocument(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvDecommissioningDocument,
      variables: { ids },
    });
  }
}
