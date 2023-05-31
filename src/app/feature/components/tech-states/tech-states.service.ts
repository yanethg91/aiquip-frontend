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
import { ITechStates } from './interfaces/tech-states.interface';

const fakeData: ITechStates[] = [
  {
    id: 'Bueno',
    acronym: 'B',
  },
  {
    id: 'Malo',
    acronym: 'M',
  },
  {
    id: 'Regular',
    acronym: 'R',
  },
];

@Injectable()
export class TechStatesService implements IServeData<ITechStates> {
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<ITechStates>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
