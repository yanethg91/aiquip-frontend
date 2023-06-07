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
import { IEquipTypes } from './interfaces/equip-types.interface';

const fakeData: IEquipTypes[] = [
  {
    id: '1',
    name: 'Equipo #1',
    code: '1',
    initials: 'D1',
    equipGroup: 'Uno ahí',
  },
  {
    id: '2',
    name: 'Equipo #2',
    code: '2',
    initials: 'E2',
    equipGroup: 'Uno allá',
  },
  {
    id: '3',
    name: 'Equipo #3',
    code: '3',
    initials: 'C3',
    equipGroup: 'Uno aquí',
  },
];

@Injectable()
export class EquipTypesService implements IServeData<IEquipTypes> {
  equipsGroup = ['Marítimo', 'Construcción', 'Transporte'];
  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sort?: ISorting | undefined,
    dataFilter?: ISearchFilter[],
    dataFilterAnd?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<IEquipTypes>> {
    return of({
      count: 3,
      items: fakeData,
    }).pipe(delay(10));
  }
}
