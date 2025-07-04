import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IReportOverdueRequests } from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.methods';
import { DEPRECIATION_TABLE_CONFIG } from '@feature/components/reports/report-depreciation/auxiliar/depreciation.config';

export const REPORT_OVERDUE_REQUESTS_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'nothing',
    label: '',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'noInventory',
    label: 'No. Inventario',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'type',
    label: 'Tipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'state',
    label: 'Estado técnico',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'requestDate',
    label: 'Fecha solicitud',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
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
];

export const REPORT_OVERDUE_REQUESTS_PARTIAL_ROW: ITablePartial[] = [
  { field: 'noInventoryCalc', label: 'noInventory' },
  { field: 'typeCalc', label: 'brand' },
  { field: 'stateCalc', label: 'model' },
  { field: 'requestDateCalc', label: 'equipmentType' },
  { field: 'legalPersonCalc', label: 'initialValue' },
  { field: 'countCalc', label: 'count' },
];

export const REPORT_OVERDUE_REQUESTS_TABLE_CONFIG: Partial<ITableSettings> = {
  groupByField: 'code',
  showInitialGroup: true,
  showPartialTotal: true,
  showFooter: true,
};

export const REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC = (
  originalData: IReportOverdueRequests[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IReportOverdueRequests>(
      data,
      'count',
      DEPRECIATION_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC = (
  originalData: IReportOverdueRequests[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IReportOverdueRequests>(
      REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
