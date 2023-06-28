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
import { IClasEq } from './interface/clas-eq.interface';

const fakeData: IClasEq[] = [
  {
    id: '110104083457',
    country: 'Francia',
    trademark: 'RICHARD CONT.',
    model: 'CD-6',
    typeEq: 'BULLDOZERS S/ESTERAS',
    typeMachine: 'Básica',
  },
  {
    id: '110104083459',
    country: 'Francia',
    trademark: 'RICHARD CONT.',
    model: 'CD-6E',
    typeEq: 'BULLDOZERS S/ESTERAS',
    typeMachine: 'Básica',
  },
  {
    id: '110104083461',
    country: 'Rusia',
    trademark: 'RICHARD CONT.',
    model: 'CD-7B',
    typeEq: 'BULLDOZERS S/ESTERAS',
    typeMachine: 'Básica',
  },
];

@Injectable()
export class ClasEqService implements IServeData<IClasEq> {
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<IClasEq>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
