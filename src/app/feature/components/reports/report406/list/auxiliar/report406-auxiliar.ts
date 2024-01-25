import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.config';
import { IReport406Data, IReport406Interface } from './report406-interface';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'code',
    label: 'Código / Tipo de equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
  {
    field: 'acronym',
    label: 'Siglas',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
  {
    field: 'brand',
    label: 'Marca',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'brandModelE',
    label: 'Modelo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'noInventary',
    label: 'No. Inventario',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
  {
    field: 'country',
    label: 'Pais',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'sNumber',
    label: 'Serie',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'tuition',
    label: 'Matrícula',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'technicalState',
    label: 'Estado tecnico',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalc', label: 'Contador' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IReport406Interface[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IReport406Interface>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IReport406Interface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IReport406Interface>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
