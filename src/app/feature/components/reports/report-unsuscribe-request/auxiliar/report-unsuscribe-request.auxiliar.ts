import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IReportUnsuscribeRequest } from '@feature/components/reports/report-unsuscribe-request/auxiliar/report-unsuscribe-request.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-unsuscribe-request/auxiliar/report-unsuscribe-request.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-unsuscribe-request/auxiliar/report-unsuscribe-request.config';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'noInventary',
    label: 'No. Inventario',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'code',
    label: 'Tipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'technicalState',
    label: 'Estado Técnico',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'currentSituation',
    label: 'Fecha de Solicitud',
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
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalc', label: 'Contador' },
  { field: 'countEquip', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IReportUnsuscribeRequest[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IReportUnsuscribeRequest>(
      data,
      'code',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IReportUnsuscribeRequest[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IReportUnsuscribeRequest>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
