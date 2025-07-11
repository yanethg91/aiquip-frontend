import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  IReportOverdueRequestsData
} from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.methods';

export const REPORT_OVERDUE_REQUESTS_TABLE_FIELDS: ITableFields[] = [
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
    field: 'technicalState',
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
    field: 'issuingLegalPerson',
    label: 'Entidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
];

export const REPORT_OVERDUE_REQUESTS_PARTIAL_ROW: ITablePartial[] = [
  { field: 'noInventoryCalc', label: 'noInventory' },
  { field: 'technicalStateCalc', label: 'technicalState' },
  { field: 'countCalc', label: 'count' },
];

export const REPORT_OVERDUE_REQUESTS_TABLE_CONFIG: Partial<ITableSettings> = {
  groupByField: 'issuingLegalPerson',
  showInitialGroup: true,
  showPartialTotal: true,
  showFooter: true,
};

export const REPORT_OVERDUE_REQUESTS_PARTIAL_ROW_CALC = (
  originalData: IReportOverdueRequestsData[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IReportOverdueRequestsData>(
      data,
      'count',
      REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const REPORT_OVERDUE_REQUESTS_TOTAL_ROW_CALC = (
  originalData: IReportOverdueRequestsData[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IReportOverdueRequestsData>(
      REPORT_OVERDUE_REQUESTS_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
