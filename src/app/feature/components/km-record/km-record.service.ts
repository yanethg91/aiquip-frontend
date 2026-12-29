import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  GET_ALL_KmRecord,
  GET_KM_ACUMULADO,
  CREATE_CreateKmRecord,
  UPDATE_UpdateKmRecord,
  REMOVE_DeleteKmRecord,
} from './km-record.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IKmAcumuladoMes, IKmRecord } from './interfaces/km-record.interface';
import { IKmRecordCreate } from './interfaces/km-record-create.interface';
import { IKmRecordUpdate } from './interfaces/km-record-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class KmRecordService {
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
  ): Observable<IPaginateOutDTO<IKmRecord>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getKmRecords(page);
  }

  getKmRecords(page: IPaginateDTO): Observable<IPaginateOutDTO<IKmRecord>> {
    return this.apollo
      .watchQuery<{ kmRecordRecords: IPaginateOutDTO<IKmRecord> }>({
        query: GET_ALL_KmRecord,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.kmRecordRecords),
      );
  }

  /** RF-EXP-12: acumulado mensual por equipo (recalculado por el backend). */
  kmAcumuladoMes(equipmentId: string, year: string, month: string): Observable<IKmAcumuladoMes> {
    return this.apollo
      .watchQuery<{ kmAcumuladoMes: IKmAcumuladoMes }>({
        query: GET_KM_ACUMULADO,
        variables: { equipmentId, year, month },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.kmAcumuladoMes),
      );
  }

  createKmRecord(item: IKmRecordCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateKmRecord,
      variables: { input: item },
    });
  }

  updateKmRecord(item: IKmRecordUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateKmRecord,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateKmRecord: IKmRecord;
            }
          ).updateKmRecord;
        }),
      );
  }

  deleteKmRecord(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteKmRecord,
      variables: { ids },
    });
  }
}
