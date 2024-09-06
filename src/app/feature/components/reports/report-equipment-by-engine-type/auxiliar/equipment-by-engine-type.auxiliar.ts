import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IEquipmentByEngineTypeInterface } from '@feature/components/reports/report-equipment-by-engine-type/auxiliar/equipment-by-engine-type.interface';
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
    field: 'legalPerson',
    label: 'Entidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
];

export const EQUIPMENT_BY_ENGINE_TYPE_PARTIAL_ROW: ITablePartial[] = [
  { field: 'noInventaryCalc', label: 'noInventaryCalc' },
  { field: 'brandCalc', label: 'brandCalc' },
  { field: 'modelCalc', label: 'modelCalc' },
  { field: 'machineryTypeCalc', label: 'machineryType' },
];

// Método para agrupar los equipos de un arreglo por tipo de maquinaria y contar la cantidad de cada grupo.
// Devuelve un arreglo de objetos, cada objeto tiene dos propiedades: machinery y count.
export function equipmentByMachineryTypePartialCalc(
  originalData: IEquipmentByEngineTypeInterface[],
): { machinery: string; count: number }[] {
  const entityCountMap = new Map<string, number>();

  originalData.forEach((item) => {
    const currentCount =
      entityCountMap.get(item.classifier.machineryType.name) || 0;
    entityCountMap.set(item.classifier.machineryType.name, currentCount + 1);
  });

  return Array.from(entityCountMap.entries()).map(([machinery, count]) => ({
    machinery,
    count,
  }));
}

export const EQUIPMENT_BY_ENGINE_TYPE_ROW_CALC = (
  originalData: IEquipmentByEngineTypeInterface[],
) => ({
  machineryTypeCalc: (data: any) => {
    return getPartial<IEquipmentByEngineTypeInterface>(
      data,
      'machineryType',
      EQUIPMENT_BY_ENGINE_TYPE_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

function getPartial<T>(
  data: any,
  field: string,
  checkField: string,
  originalData: T[],
) {
  let index = originalData.indexOf(data as T);
  let total = 0;

  while (
    index >= 0 &&
    (originalData as any)[index][checkField] == data[checkField]
  ) {
    total += 1;
    index--;
  }
  return total;
}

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
