import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IReportEquipmentWithoutSerialNumber } from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.config';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'code',
    label: 'Código/Tipo de Equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'initials',
    label: 'Siglas',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'country',
    label: 'País',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'brand',
    label: 'Marca',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'model',
    label: 'Modelo',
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
    label: 'Situación Actual',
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
  originalData: IReportEquipmentWithoutSerialNumber[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IReportEquipmentWithoutSerialNumber>(
      data,
      'code',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IReportEquipmentWithoutSerialNumber[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IReportEquipmentWithoutSerialNumber>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
