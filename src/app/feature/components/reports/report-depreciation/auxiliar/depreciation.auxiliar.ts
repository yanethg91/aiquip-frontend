import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IDepreciationInterface } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-depreciation/auxiliar/depreciation.methods';
import { DEPRECIATION_TABLE_CONFIG } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.config';

export const DEPRECIATION_TABLE_FIELDS: ITableFields[] = [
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
    field: 'noInventory',
    label: 'No. Inventario',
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
    field: 'model',
    label: 'Modelo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'equipmentType',
    label: 'Tipo de Equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'initialValue',
    label: 'Valor inicial',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'right',
  },
  {
    field: 'bookValue',
    label: 'Valor contable',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'right',
  },
  {
    field: 'rateDepreciation',
    label: 'Tasa de depreciación',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'right',
  },
  {
    field: 'accumulatedDepreciation',
    label: 'Depreciación acumulada',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'right',
  },
  {
    field: 'residualValue',
    label: 'Valor residual',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'right',
  },
];

export const DEPRECIATION_PARTIAL_ROW: ITablePartial[] = [];

export const DEPRECIATION_PARTIAL_ROW_CALC = (
  originalData: IDepreciationInterface[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IDepreciationInterface>(
      data,
      'count',
      DEPRECIATION_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const DEPRECIATION_TOTAL_ROW_CALC = (
  originalData: IDepreciationInterface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IDepreciationInterface>(
      DEPRECIATION_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
