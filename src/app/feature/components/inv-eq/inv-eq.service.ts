import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';

import { map, take as takeOne } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { gql } from 'apollo-angular';
import { IInvEq } from './interface/inv-eq.interface';

/**
 * Servicio del prototipo `/inv-eq` conectado al backend real (RF-INV-03):
 * obtiene el inventario de equipos por entidad desde el módulo de equipos.
 */
@Injectable()
export class InvEqService implements IServeData<IInvEq> {
  constructor(private readonly apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IInvEq>> {
    return this.apollo
      .watchQuery<{
        getEquipment: { count: number; items: any[] };
      }>({
        query: gql`
          query GetInvEq($page: PaginateDTO!) {
            getEquipment(paginationDto: $page) {
              count
              items {
                id
                tuition
                sNumber
                classifier {
                  equipmentType {
                    initials
                    name
                  }
                  brand {
                    name
                  }
                  model {
                    name
                  }
                }
                currentSituation {
                  initials
                }
                technicalState {
                  initials
                }
                legalPerson {
                  name
                }
              }
            }
          }
        `,
        variables: { page: { skip: skip ?? 0, take: take ?? 10 } },
      })
      .valueChanges.pipe(
        takeOne(1),
        map((res) => {
          const result = res.data.getEquipment;
          const items: IInvEq[] = (result.items ?? []).map((e: any) => ({
            id: e.id,
            registration: e.tuition ?? '',
            typeEq: e.classifier?.equipmentType?.initials ?? '',
            trademark: e.classifier?.brand?.name ?? '',
            model: e.classifier?.model?.name ?? '',
            serial: e.sNumber ?? '',
            actualSit: e.currentSituation?.initials ?? '',
            state: e.technicalState?.initials ?? '',
            entity: e.legalPerson?.name ?? '',
          }));
          return { count: result.count ?? 0, items };
        }),
      );
  }
}
