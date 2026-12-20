import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_UserRole } from './user-role.queries';
import { CREATE_CreateUserRole } from './user-role.queries';
import { UPDATE_UpdateUserRole } from './user-role.queries';
import { REMOVE_DeleteUserRole } from './user-role.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IUserRole } from './interfaces/user-role.interface';
import { IUserRoleCreate } from './interfaces/user-role-create.interface';
import { IUserRoleUpdate } from './interfaces/user-role-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class UserRoleService {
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
  ): Observable<IPaginateOutDTO<IUserRole>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getUserRoles(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IUserRole | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_UserRole,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              userRoles: IPaginateOutDTO<IUserRole>;
            }
          ).userRoles.items[0];
        }),
      );
  }

  getUserRoles(page: IPaginateDTO): Observable<IPaginateOutDTO<IUserRole>> {
    return this.apollo
      .watchQuery<{ userRoles: IPaginateOutDTO<IUserRole> }>({
        query: GET_ALL_UserRole,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.userRoles;
        }),
      );
  }

  createUserRole(item: IUserRoleCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateUserRole,
      variables: { input: item },
    });
  }

  updateUserRole(item: IUserRoleUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateUserRole,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateUserRole: IUserRole;
            }
          ).updateUserRole;
        }),
      );
  }

  deleteUserRole(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteUserRole,
      variables: { ids },
    });
  }
}
