import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.config';
import {
  IEquipmentReportData,
  IEquipmentWithoutSerialInterface,
} from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.interface';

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
    field: 'noInventary',
    label: 'No. Inventario',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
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
    field: 'country',
    label: 'Pais',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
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
    field: 'technicalState',
    label: 'Estado tecnico',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'currentSituation',
    label: 'Situación Actual',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'legalPerson',
    label: 'Entidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalc', label: 'Contador' },
  { field: 'depreciationValueCalc', label: 'depreciationValue' },
  { field: 'serieCalc', label: 'serieCalc' },
  { field: 'actualSituationCalc', label: 'actualSituationCalc' },
  { field: 'codReeupCalc', label: 'codReeupCalc' },
  { field: 'entityCalc', label: 'entityCalc' },
  { field: 'ownerEntityCalc', label: 'ownerEntityCalc' },
  { field: 'ownerOrganismCalc', label: 'ownerOrganismCalc' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IEquipmentWithoutSerialInterface[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IEquipmentWithoutSerialInterface>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IEquipmentWithoutSerialInterface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IEquipmentWithoutSerialInterface>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
