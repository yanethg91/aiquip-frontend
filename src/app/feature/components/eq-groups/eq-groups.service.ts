// @Autor:Gianni Martinez
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  ISearchFilter,
  ISorting,
  IPaginateOutDTO,
  IServeData,
} from '@shared/components/data-grid/component/interface';

import { delay, of } from 'rxjs';
import { IEqGroups } from './interfaces/eq-groups.interface';

const fakeData: IEqGroups[] = [
  {
    id: '1',
    name: 'Marítimo',
    initials: 'M',
  },
  {
    id: '2',
    name: 'Construcción',
    initials: 'C',
  },
  {
    id: '3',
    name: 'Transporte',
    initials: 'T',
  },
];

@Injectable()
export class EqGroupsService implements IServeData<IEqGroups> {
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<IEqGroups>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
