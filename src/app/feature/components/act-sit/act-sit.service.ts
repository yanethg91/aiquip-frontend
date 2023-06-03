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
import { IActSit } from './interfaces/act-sit.interface';

const fakeData: IActSit[] = [
  {
    id: 'Conservación',
    acronym: 'COS',
  },
  {
    id: 'Fuera de producción',
    acronym: 'FP',
  },
  {
    id: 'Proceso de baja',
    acronym: 'PB',
  },
];

@Injectable()
export class ActSitService implements IServeData<IActSit> {
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<IActSit>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
