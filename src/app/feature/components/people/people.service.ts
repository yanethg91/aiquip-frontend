// @Autor:Gianni Martinez
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  ISearchFilter,
  ISorting,
  IPaginateOutDTO,
  IServeData,
} from '@shared/components/data-grid/component/interface';

import { IPeople } from './interfaces/people.interface';
import { delay, of } from 'rxjs';

const fakeData: IPeople[] = [
  {
    id: 'Gianni',
    charge: 'FrontEnd',
  },
  {
    id: 'Yanet',
    charge: 'Analista',
  },
  {
    id: 'Lisbet',
    charge: 'Analista',
  },
  {
    id: 'Luiser',
    charge: 'BackEnd',
  },
];

@Injectable()
export class PeopleService implements IServeData<IPeople> {
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<IPeople>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
