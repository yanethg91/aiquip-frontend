import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_DigitalExpediente } from './digital-expediente.queries';
import { CREATE_CreateDigitalExpediente } from './digital-expediente.queries';
import { UPDATE_UpdateDigitalExpediente } from './digital-expediente.queries';
import { REMOVE_DeleteDigitalExpediente } from './digital-expediente.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IDigitalExpediente } from './interfaces/digital-expediente.interface';
import { IDigitalExpedienteCreate } from './interfaces/digital-expediente-create.interface';
import { IDigitalExpedienteUpdate } from './interfaces/digital-expediente-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class DigitalExpedienteService {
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
  ): Observable<IPaginateOutDTO<IDigitalExpediente>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getDigitalExpedientes(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IDigitalExpediente | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_DigitalExpediente,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              digitalExpedientes: IPaginateOutDTO<IDigitalExpediente>;
            }
          ).digitalExpedientes.items[0];
        }),
      );
  }

  getDigitalExpedientes(page: IPaginateDTO): Observable<IPaginateOutDTO<IDigitalExpediente>> {
    return this.apollo
      .watchQuery<{ digitalExpedientes: IPaginateOutDTO<IDigitalExpediente> }>({
        query: GET_ALL_DigitalExpediente,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.digitalExpedientes;
        }),
      );
  }

  createDigitalExpediente(item: IDigitalExpedienteCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateDigitalExpediente,
      variables: { input: item },
    });
  }

  updateDigitalExpediente(item: IDigitalExpedienteUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateDigitalExpediente,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateDigitalExpediente: IDigitalExpediente;
            }
          ).updateDigitalExpediente;
        }),
      );
  }

  deleteDigitalExpediente(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteDigitalExpediente,
      variables: { ids },
    });
  }
}
