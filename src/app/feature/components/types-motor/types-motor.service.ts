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
import { ITypesMotor } from './interfaces/types-motor.interface';

const fakeData: ITypesMotor[] = [
  {
    id: 'Diesel',
    acronym: 'D',
  },
  {
    id: 'Eléctrico',
    acronym: 'E',
  },
  {
    id: 'Gasolina',
    acronym: 'G',
  },
];

@Injectable()
export class TypesMotorService implements IServeData<ITypesMotor> {
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<ITypesMotor>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
