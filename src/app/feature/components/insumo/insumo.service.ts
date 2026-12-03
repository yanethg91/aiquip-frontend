import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { map, take } from 'rxjs';
import {
  GET_INSUMOS,
  CREATE_INSUMOS_FROM_NOMENCLATORS,
  UPDATE_INSUMO,
  REMOVE_INSUMO,
  GET_INSUMO_PRICES,
  ADD_INSUMO_PRICE,
  REMOVE_INSUMO_PRICE,
  GET_ALL_FUEL,
  GET_ALL_GREASE,
  GET_ALL_OIL,
} from './insumo.queries';
import { IInsumo, IInsumoPrice } from './interfaces/insumo.interface';
import { IInsumoUpdate } from './interfaces/insumo-update.interface';
import { IInsumoPriceCreate } from './interfaces/insumo-price-create.interface';
import { IInsumoBatchCreate } from './interfaces/insumo-item-batch.interface';
import {
  IFuelNomenclator,
  IGreaseNomenclator,
  IOilNomenclator,
} from './interfaces/nomenclador-items.interface';

@Injectable()
export class InsumoService {
  private apollo = inject(Apollo);

  constructor() {}

  findAllPagination(
    skip?: number,
    take?: number,
    sortField?: ISorting,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IInsumo>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getInsumos(page);
  }

  private getInsumos(page: IPaginateDTO): Observable<IPaginateOutDTO<IInsumo>> {
    return this.apollo
      .watchQuery<{ getInsumo: any }>({
        query: GET_INSUMOS,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((result) => {
          const raw = result.data.getInsumo;
          return {
            count: raw.count,
            items: raw.items,
          } as IPaginateOutDTO<IInsumo>;
        }),
      );
  }

  createInsumosFromNomenclators(input: IInsumoBatchCreate) {
    return this.apollo.mutate({
      mutation: CREATE_INSUMOS_FROM_NOMENCLATORS,
      variables: { input },
    });
  }

  updateInsumo(input: IInsumoUpdate) {
    return this.apollo.mutate({
      mutation: UPDATE_INSUMO,
      variables: { input },
    });
  }

  deleteInsumo(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_INSUMO,
      variables: { ids },
    });
  }

  getInsumoPrices(insumoId: string): Observable<IInsumoPrice[]> {
    return this.apollo
      .watchQuery<{ getInsumoPrices: IInsumoPrice[] }>({
        query: GET_INSUMO_PRICES,
        variables: { insumoId },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getInsumoPrices),
      );
  }

  addPrice(input: IInsumoPriceCreate) {
    return this.apollo.mutate({
      mutation: ADD_INSUMO_PRICE,
      variables: { input },
    });
  }

  removePrice(id: string) {
    return this.apollo.mutate({
      mutation: REMOVE_INSUMO_PRICE,
      variables: { id },
    });
  }

  // === Lectura de nomencladores usando Apollo directamente ===

  getFuels(page?: IPaginateDTO): Observable<{ count: number; items: IFuelNomenclator[] }> {
    const p = page || { skip: 0, take: 100 };
    return this.apollo
      .watchQuery<{ getFuel: any }>({
        query: GET_ALL_FUEL,
        variables: { page: p },
      })
      .valueChanges.pipe(
        take(1),
        map((result) => result.data.getFuel),
      );
  }

  getOils(page?: IPaginateDTO): Observable<{ count: number; items: IOilNomenclator[] }> {
    const p = page || { skip: 0, take: 100 };
    return this.apollo
      .watchQuery<{ getOil: any }>({
        query: GET_ALL_OIL,
        variables: { page: p },
      })
      .valueChanges.pipe(
        take(1),
        map((result) => result.data.getOil),
      );
  }

  getGreases(page?: IPaginateDTO): Observable<{ count: number; items: IGreaseNomenclator[] }> {
    const p = page || { skip: 0, take: 100 };
    return this.apollo
      .watchQuery<{ getGrease: any }>({
        query: GET_ALL_GREASE,
        variables: { page: p },
      })
      .valueChanges.pipe(
        take(1),
        map((result) => result.data.getGrease),
      );
  }

  // === End Lectura de nomencladores ===
}
