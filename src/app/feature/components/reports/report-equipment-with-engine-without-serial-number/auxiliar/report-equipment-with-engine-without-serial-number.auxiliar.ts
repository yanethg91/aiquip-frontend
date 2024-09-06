import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { IEquipementsWithEngineWithoutSerialNumber } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.interface';
import { EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/auxiliar/report-equipment-with-engine-without-serial-number.config';

export const EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_FIELDS: ITableFields[] = [
  {
    field: 'codeType',
    label: 'Código / Tipo de Equipo',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'noInventary',
    label: 'No. Inventario',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'country',
    label: 'País',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'brand',
    label: 'Marca',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'model',
    label: 'Modelo',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'technicalState',
    label: 'Estado técnico',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
    position: 'center',
  },
  {
    field: 'currentSituation',
    label: 'Situación actual',
    sort: false,
    filter: false,
    type: 'string',
    width: 100,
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

export const EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_PARTIAL_ROW: ITablePartial[] = [
  { field: 'codeTypeCalc', label: 'codeType' },
  { field: 'noInventaryCalc', label: 'noInventaryCalc' },
  { field: 'countryCalc', label: 'countryCalc' },
  { field: 'brandCalc', label: 'brandCalc' },
  { field: 'modelCalc', label: 'modelCalc' },
  { field: 'technicalStateCalc', label: 'technicalStateCalc' },
  { field: 'currentSituationCalc', label: 'currentSituationCalc' },
];

// Método para agrupar los equipos de un arreglo por tipo de maquinaria y contar la cantidad de cada grupo.
// Devuelve un arreglo de objetos, cada objeto tiene dos propiedades: machinery y count.
export function equipmentsWithEngineWithoutSerialNumber(
  originalData: IEquipementsWithEngineWithoutSerialNumber[],
): { codeType: string; count: number }[] {
  const entityCountMap = new Map<string, number>();

  originalData.forEach((item) => {
    const currentCount =
      entityCountMap.get(item.classifier.equipmentType.code) || 0;
    entityCountMap.set(item.classifier.equipmentType.code, currentCount + 1);
  });

  return Array.from(entityCountMap.entries()).map(([codeType, count]) => ({
    codeType,
    count,
  }));
}

export const EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_ROW_CALC = (
  originalData: IEquipementsWithEngineWithoutSerialNumber[],
) => ({
  codeTypeCalc: (data: any) => {
    return getPartial<IEquipementsWithEngineWithoutSerialNumber>(
      data,
      'code',
      EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_PARTIAL_ROW_CALC = (
  originalData: IEquipementsWithEngineWithoutSerialNumber[],
) => ({
  codeTypeCalc: (data: any) => {
    return getPartial<IEquipementsWithEngineWithoutSerialNumber>(
      data,
      'code',
      EQUIPMENTS_ENGINE_WITHOUT_SNUMBER_TABLE_CONFIG.groupByField!,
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
