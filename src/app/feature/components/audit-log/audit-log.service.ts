import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_AuditLog } from './audit-log.queries';
import { CREATE_CreateAuditLog } from './audit-log.queries';
import { UPDATE_UpdateAuditLog } from './audit-log.queries';
import { REMOVE_DeleteAuditLog } from './audit-log.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IAuditLog } from './interfaces/audit-log.interface';
import { IAuditLogCreate } from './interfaces/audit-log-create.interface';
import { IAuditLogUpdate } from './interfaces/audit-log-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class AuditLogService {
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
  ): Observable<IPaginateOutDTO<IAuditLog>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getAuditLogs(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IAuditLog | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_AuditLog,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              auditLogs: IPaginateOutDTO<IAuditLog>;
            }
          ).auditLogs.items[0];
        }),
      );
  }

  getAuditLogs(page: IPaginateDTO): Observable<IPaginateOutDTO<IAuditLog>> {
    return this.apollo
      .watchQuery<{ auditLogs: IPaginateOutDTO<IAuditLog> }>({
        query: GET_ALL_AuditLog,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.auditLogs;
        }),
      );
  }

  createAuditLog(item: IAuditLogCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateAuditLog,
      variables: { input: item },
    });
  }

  updateAuditLog(item: IAuditLogUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateAuditLog,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateAuditLog: IAuditLog;
            }
          ).updateAuditLog;
        }),
      );
  }

  deleteAuditLog(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteAuditLog,
      variables: { ids },
    });
  }
}
