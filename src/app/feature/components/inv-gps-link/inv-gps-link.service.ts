import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  GET_ALL_InvGpsLink,
  GET_BY_EQUIPMENT_InvGpsLink,
  GET_ACTIVE_InvGpsLink,
  CREATE_CreateInvGpsLink,
  UPDATE_UpdateInvGpsLink,
  CLOSE_InvGpsLink,
  REMOVE_DeleteInvGpsLink,
} from './inv-gps-link.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IInvGpsLink } from './interfaces/inv-gps-link.interface';
import { IInvGpsLinkCreate } from './interfaces/inv-gps-link-create.interface';
import { IInvGpsLinkUpdate } from './interfaces/inv-gps-link-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class InvGpsLinkService {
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
  ): Observable<IPaginateOutDTO<IInvGpsLink>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInvGpsLinks(page);
  }

  getInvGpsLinks(page: IPaginateDTO): Observable<IPaginateOutDTO<IInvGpsLink>> {
    return this.apollo
      .watchQuery<{ invGpsLinkRecords: IPaginateOutDTO<IInvGpsLink> }>({
        query: GET_ALL_InvGpsLink,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.invGpsLinkRecords),
      );
  }

  /** RF-INV-07: historial de vinculaciones GPS de un equipo. */
  findByEquipment(equipmentId: string): Observable<IInvGpsLink[]> {
    return this.apollo
      .watchQuery<{ invGpsLinksByEquipment: IInvGpsLink[] }>({
        query: GET_BY_EQUIPMENT_InvGpsLink,
        variables: { equipmentId },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.invGpsLinksByEquipment),
      );
  }

  /** RF-INV-07: vínculo GPS activo del equipo (si existe). */
  findActiveByEquipment(equipmentId: string): Observable<IInvGpsLink | null> {
    return this.apollo
      .watchQuery<{ invGpsActiveLink: IInvGpsLink | null }>({
        query: GET_ACTIVE_InvGpsLink,
        variables: { equipmentId },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.invGpsActiveLink),
      );
  }

  createInvGpsLink(item: IInvGpsLinkCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateInvGpsLink,
      variables: { input: item },
    });
  }

  updateInvGpsLink(item: IInvGpsLinkUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateInvGpsLink,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateInvGpsLink: IInvGpsLink;
            }
          ).updateInvGpsLink;
        }),
      );
  }

  /** RF-INV-07: cierre (desvinculación) conservando historial. */
  closeInvGpsLink(id: string, dateTo: string) {
    return this.apollo.mutate({
      mutation: CLOSE_InvGpsLink,
      variables: { id, dateTo },
    });
  }

  deleteInvGpsLink(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteInvGpsLink,
      variables: { ids },
    });
  }
}
