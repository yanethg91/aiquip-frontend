import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvComponent } from './inv-component.queries';
import { CREATE_CreateInvComponent } from './inv-component.queries';
import { UPDATE_UpdateInvComponent } from './inv-component.queries';
import { REMOVE_DeleteInvComponent } from './inv-component.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvComponent } from './interfaces/inv-component.interface';
import { IInvComponentCreate } from './interfaces/inv-component-create.interface';
import { IInvComponentUpdate } from './interfaces/inv-component-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvComponentService {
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
  ): Observable<IPaginateOutDTO<IInvComponent>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvComponents(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvComponent | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvComponent,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invComponentRecords: IPaginateOutDTO<IInvComponent>;
            }
          ).invComponentRecords.items[0];
        }),
      );
  }

  getInvComponents(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvComponent>> {
    return this.apollo
      .watchQuery<{ invComponentRecords: IPaginateOutDTO<IInvComponent> }>({
        query: GET_ALL_InvComponent,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invComponentRecords;
        }),
      );
  }

  createInvComponent(item: IInvComponentCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvComponent,
      variables: { input: item },
    });
  }

  updateInvComponent(item: IInvComponentUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvComponent,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvComponent: IInvComponent;
            }
          ).updateInvComponent;
        }),
      );
  }

  deleteInvComponent(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvComponent,
      variables: { ids },
    });
  }
}
