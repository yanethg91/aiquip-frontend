import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvOperatorAssignment } from './inv-operator-assignment.queries';
import { CREATE_CreateInvOperatorAssignment } from './inv-operator-assignment.queries';
import { UPDATE_UpdateInvOperatorAssignment } from './inv-operator-assignment.queries';
import { REMOVE_DeleteInvOperatorAssignment } from './inv-operator-assignment.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvOperatorAssignment } from './interfaces/inv-operator-assignment.interface';
import { IInvOperatorAssignmentCreate } from './interfaces/inv-operator-assignment-create.interface';
import { IInvOperatorAssignmentUpdate } from './interfaces/inv-operator-assignment-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvOperatorAssignmentService {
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
  ): Observable<IPaginateOutDTO<IInvOperatorAssignment>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvOperatorAssignments(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvOperatorAssignment | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvOperatorAssignment,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invOperatorAssignmentRecords: IPaginateOutDTO<IInvOperatorAssignment>;
            }
          ).invOperatorAssignmentRecords.items[0];
        }),
      );
  }

  getInvOperatorAssignments(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvOperatorAssignment>> {
    return this.apollo
      .watchQuery<{ invOperatorAssignmentRecords: IPaginateOutDTO<IInvOperatorAssignment> }>({
        query: GET_ALL_InvOperatorAssignment,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invOperatorAssignmentRecords;
        }),
      );
  }

  createInvOperatorAssignment(item: IInvOperatorAssignmentCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvOperatorAssignment,
      variables: { input: item },
    });
  }

  updateInvOperatorAssignment(item: IInvOperatorAssignmentUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvOperatorAssignment,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvOperatorAssignment: IInvOperatorAssignment;
            }
          ).updateInvOperatorAssignment;
        }),
      );
  }

  deleteInvOperatorAssignment(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvOperatorAssignment,
      variables: { ids },
    });
  }
}
