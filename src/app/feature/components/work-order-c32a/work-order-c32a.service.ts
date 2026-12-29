import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import {
  GET_ALL_WorkOrderC32A,
  GET_FHE_EQUIPOS,
  CREATE_CreateWorkOrderC32A,
  UPDATE_UpdateWorkOrderC32A,
  REMOVE_DeleteWorkOrderC32A,
} from './work-order-c32a.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IWorkOrderC32A } from './interfaces/work-order-c32a.interface';
import { IWorkOrderC32ACreate } from './interfaces/work-order-c32a-create.interface';
import { IWorkOrderC32AUpdate } from './interfaces/work-order-c32a-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

/** RF-EXP-08: fila de FHE por equipo (mes y acumulado del año). */
export interface IFheEquipoRow {
  equipo: string;
  year: string;
  month?: string;
  ftrMes: number;
  fhbMes: number;
  fheMes?: number | null;
  ftrAcumulado: number;
  fhbAcumulado: number;
  fheAcumulado?: number | null;
}

@Injectable()
export class WorkOrderC32AService {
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
  ): Observable<IPaginateOutDTO<IWorkOrderC32A>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getWorkOrderC32As(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IWorkOrderC32A | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_WorkOrderC32A,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              workOrderC32ARecords: IPaginateOutDTO<IWorkOrderC32A>;
            }
          ).workOrderC32ARecords.items[0];
        }),
      );
  }

  getWorkOrderC32As(page: IPaginateDTO): Observable<IPaginateOutDTO<IWorkOrderC32A>> {
    return this.apollo
      .watchQuery<{ workOrderC32ARecords: IPaginateOutDTO<IWorkOrderC32A> }>({
        query: GET_ALL_WorkOrderC32A,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.workOrderC32ARecords;
        }),
      );
  }

  /** RF-EXP-08: FHE del mes y acumulado del año por equipo (C-34). */
  fheEquipos(year: string, month?: string): Observable<IFheEquipoRow[]> {
    return this.apollo
      .watchQuery<{ fheEquipos: IFheEquipoRow[] }>({
        query: GET_FHE_EQUIPOS,
        variables: { year, month },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.fheEquipos ?? []),
      );
  }

  createWorkOrderC32A(item: IWorkOrderC32ACreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateWorkOrderC32A,
      variables: { input: item },
    });
  }

  updateWorkOrderC32A(item: IWorkOrderC32AUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateWorkOrderC32A,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateWorkOrderC32A: IWorkOrderC32A;
            }
          ).updateWorkOrderC32A;
        }),
      );
  }

  deleteWorkOrderC32A(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteWorkOrderC32A,
      variables: { ids },
    });
  }
}
