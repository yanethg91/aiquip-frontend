import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { getPartial } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.config';
import { getMany, getManyTotal } from './report415-methods';
import { IReport415 } from './report415-interface';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'serial',
    label: 'Código',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'equipmenttype',
    label: 'Tipo de equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cant Eq',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cant Países',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cant Marca',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cant Mod',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Prom VU',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Prom Edad',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Prom P Fund',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Prom Pot',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'REd0-4',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'REd5-9',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'REd10-14',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'REd+14',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
  {
    field: 'technical-state',
    label: 'Est TécB',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technical-state',
    label: 'Est TécR',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technical-state',
    label: 'Est TécM',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalac', label: 'nothing' },
  { field: 'countEquip', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (originalData: IReport415[]) => ({
  countCalc: (data: any) => {
    return getPartial<IReport415>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
  countEquip: (data: any) => {
    return getMany<IReport415>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (originalData: IReport415[]) => ({
  countEquipTotal: (data: any) => {
    return getManyTotal<IReport415>(originalData).toString();
  },
});
