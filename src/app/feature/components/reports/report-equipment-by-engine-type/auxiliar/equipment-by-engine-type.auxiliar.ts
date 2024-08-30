import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IEquipmentByEngineTypeInterface } from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.interface';
import {
  getPartial,
  getTotal,
} from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.methods';
import { EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG } from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.config';

export const EQUIPMENT_BY_ENGINE_TYPE_TABLE_FIELDS: ITableFields[] = [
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
    field: 'machineryType',
    label: 'Tipo Maquinaria',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'entity',
    label: 'Entidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW: ITablePartial[] = [];

export const EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW_CALC = (
  originalData: IEquipmentByEngineTypeInterface[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IEquipmentByEngineTypeInterface>(
      data,
      'count',
      EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_BY_ENGINE_TYPE_TOTAL_ROW_CALC = (
  originalData: IEquipmentByEngineTypeInterface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IEquipmentByEngineTypeInterface>(
      EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});
