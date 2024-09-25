import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IEquipmentByEntityAndBrandInterface } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';
import {
  getMany,
  getManyTotal,
  getPartial,
  getTotal,
} from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.config';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'nothing',
    label: '',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
  {
    field: 'reeup',
    label: 'Código REEUP',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
  {
    field: 'legalPerson',
    label: 'Entidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'brand',
    label: 'Marca/Modelo',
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
    type: 'string',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'reeupCalc', label: 'REEUP' },
  { field: 'brandCalc', label: 'Marca' },
  { field: 'countCalc', label: 'Contador' },
  { field: 'countEquip', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IEquipmentByEntityAndBrandInterface[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IEquipmentByEntityAndBrandInterface>(
      data,
      'brand',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
  countEquip: (data: any) => {
    return getMany<IEquipmentByEntityAndBrandInterface>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IEquipmentByEntityAndBrandInterface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IEquipmentByEntityAndBrandInterface>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
  countEquipTotal: (data: any) => {
    return getManyTotal<IEquipmentByEntityAndBrandInterface>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
