import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_InvEquipment } from './inv-equipment.queries';
import { CREATE_CreateInvEquipment } from './inv-equipment.queries';
import { UPDATE_UpdateInvEquipment } from './inv-equipment.queries';
import { REMOVE_DeleteInvEquipment } from './inv-equipment.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvEquipment } from './interfaces/inv-equipment.interface';
import { IInvEquipmentCreate } from './interfaces/inv-equipment-create.interface';
import { IInvEquipmentUpdate } from './interfaces/inv-equipment-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class InvEquipmentService {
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
  ): Observable<IPaginateOutDTO<IInvEquipment>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvEquipments(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IInvEquipment | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_InvEquipment,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              invEquipmentRecords: IPaginateOutDTO<IInvEquipment>;
            }
          ).invEquipmentRecords.items[0];
        }),
      );
  }

  getInvEquipments(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvEquipment>> {
    return this.apollo
      .watchQuery<{ invEquipmentRecords: IPaginateOutDTO<IInvEquipment> }>({
        query: GET_ALL_InvEquipment,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.invEquipmentRecords;
        }),
      );
  }

  createInvEquipment(item: IInvEquipmentCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvEquipment,
      variables: { input: item },
    });
  }

  updateInvEquipment(item: IInvEquipmentUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvEquipment,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateInvEquipment: IInvEquipment;
            }
          ).updateInvEquipment;
        }),
      );
  }

  deleteInvEquipment(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvEquipment,
      variables: { ids },
    });
  }
}
