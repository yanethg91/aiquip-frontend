import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { getPartial } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.config';
import { IEquipmentsWithSameRegistration } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.interface';
import {
  getMany,
  getManyTotal,
} from './equipment-with-same-registration.methods';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'tuition',
    label: 'Matrícula',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'legalPerson',
    label: 'Entidades que lo poseen',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cantidad',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalac', label: 'nothing' },
  { field: 'countEquip', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IEquipmentsWithSameRegistration[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IEquipmentsWithSameRegistration>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
  countEquip: (data: any) => {
    return getMany<IEquipmentsWithSameRegistration>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IEquipmentsWithSameRegistration[],
) => ({
  countEquipTotal: (data: any) => {
    return getManyTotal<IEquipmentsWithSameRegistration>(
      originalData,
    ).toString();
  },
});
