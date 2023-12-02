import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.config';
import {
  IEquipmentReportData,
  IEquipmentWSR,
} from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.interface';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'tuition',
    label: 'Matrícula',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
  {
    field: 'legalPerson',
    label: 'Entidades que lo poseen',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'left',
  },
  {
    field: 'count',
    label: 'Cantidad',
    sort: false,
    filter: false,
    type: 'number',
    width: 10,
    position: 'left',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'countCalc', label: 'Contador' },
  { field: 'countCalcTota', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (originalData: IEquipmentWSR[]) => ({
  countCalc: (data: any) => {
    return getPartial<IEquipmentWSR>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (originalData: IEquipmentWSR[]) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IEquipmentWSR>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
