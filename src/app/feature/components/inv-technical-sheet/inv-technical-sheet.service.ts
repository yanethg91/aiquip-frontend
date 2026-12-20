import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvTechnicalSheet } from './inv-technical-sheet.queries';
import { CREATE_CreateInvTechnicalSheet } from './inv-technical-sheet.queries';
import { UPDATE_UpdateInvTechnicalSheet } from './inv-technical-sheet.queries';
import { REMOVE_DeleteInvTechnicalSheet } from './inv-technical-sheet.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvTechnicalSheet } from './interfaces/inv-technical-sheet.interface';
import { IInvTechnicalSheetCreate } from './interfaces/inv-technical-sheet-create.interface';
import { IInvTechnicalSheetUpdate } from './interfaces/inv-technical-sheet-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvTechnicalSheetService {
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
  ): Observable<IPaginateOutDTO<IInvTechnicalSheet>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvTechnicalSheets(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvTechnicalSheet | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvTechnicalSheet,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invTechnicalSheetRecords: IPaginateOutDTO<IInvTechnicalSheet>;
            }
          ).invTechnicalSheetRecords.items[0];
        }),
      );
  }

  getInvTechnicalSheets(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvTechnicalSheet>> {
    return this.apollo
      .watchQuery<{ invTechnicalSheetRecords: IPaginateOutDTO<IInvTechnicalSheet> }>({
        query: GET_ALL_InvTechnicalSheet,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invTechnicalSheetRecords;
        }),
      );
  }

  createInvTechnicalSheet(item: IInvTechnicalSheetCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvTechnicalSheet,
      variables: { input: item },
    });
  }

  updateInvTechnicalSheet(item: IInvTechnicalSheetUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvTechnicalSheet,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvTechnicalSheet: IInvTechnicalSheet;
            }
          ).updateInvTechnicalSheet;
        }),
      );
  }

  deleteInvTechnicalSheet(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvTechnicalSheet,
      variables: { ids },
    });
  }
}
