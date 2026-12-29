import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  GET_ALL_HojaRuta,
  GET_HOJA_RUTA_RESUMEN,
  CREATE_CreateHojaRuta,
  UPDATE_UpdateHojaRuta,
  REMOVE_DeleteHojaRuta,
} from './hoja-ruta.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IHojaRuta, IHojaRutaResumen } from './interfaces/hoja-ruta.interface';
import { IHojaRutaCreate } from './interfaces/hoja-ruta-create.interface';
import { IHojaRutaUpdate } from './interfaces/hoja-ruta-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class HojaRutaService {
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
  ): Observable<IPaginateOutDTO<IHojaRuta>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getHojaRutas(page);
  }

  getHojaRutas(page: IPaginateDTO): Observable<IPaginateOutDTO<IHojaRuta>> {
    return this.apollo
      .watchQuery<{ hojaRutaRecords: IPaginateOutDTO<IHojaRuta> }>({
        query: GET_ALL_HojaRuta,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.hojaRutaRecords),
      );
  }

  /** RF-EXP-11: cuadros I-IV del período (año, mes y UEB opcionales). */
  hojaRutaResumen(year: string, month?: string, entityCode?: string): Observable<IHojaRutaResumen> {
    return this.apollo
      .watchQuery<{ hojaRutaResumen: IHojaRutaResumen }>({
        query: GET_HOJA_RUTA_RESUMEN,
        variables: { year, month: month || null, entityCode: entityCode || null },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.hojaRutaResumen),
      );
  }

  createHojaRuta(item: IHojaRutaCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateHojaRuta,
      variables: { input: item },
    });
  }

  updateHojaRuta(item: IHojaRutaUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateHojaRuta,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateHojaRuta: IHojaRuta;
            }
          ).updateHojaRuta;
        }),
      );
  }

  deleteHojaRuta(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteHojaRuta,
      variables: { ids },
    });
  }
}
