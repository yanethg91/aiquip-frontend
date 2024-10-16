import {
  ITableFields,
  ITablePartial,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  IEquipmentByEntityAndBrandInterface,
  IEquipmentReportData,
} from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';
import {
  getMany,
  getManyTotal,
  getPartial,
  getTotal,
} from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.methods';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.config';

export const EQUIPMENT_TABLE_FIELDS: ITableFields[] = [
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
    field: 'reeup',
    label: 'Código REEUP',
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
  {
    field: 'brand',
    label: 'Marca/Modelo',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'center',
  },
  {
    field: 'count',
    label: 'Cantidad',
    sort: false,
    filter: false,
    type: 'string',
    width: 10,
    position: 'right',
  },
];

export const EQUIPMENT_PARTIAL_ROW: ITablePartial[] = [
  { field: 'reeupCalc', label: 'REEUP' },
  { field: 'brandCalc', label: 'Marca' },
  { field: 'legalPersonCalc', label: 'Entidad' },
  { field: 'countEquip', label: 'TotalEquipos' },
];

export const EQUIPMENT_PARTIAL_ROW_CALC = (
  originalData: IEquipmentByEntityAndBrandInterface[],
) => ({
  countCalc: (data: any) => {
    return getPartial<IEquipmentByEntityAndBrandInterface>(
      data,
      'legalPerson',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
  countEquip: (data: any) => {
    return getMany<IEquipmentByEntityAndBrandInterface>(
      data,
      'count',
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

export const EQUIPMENT_TOTAL_ROW_CALC = (
  originalData: IEquipmentByEntityAndBrandInterface[],
) => ({
  countCalcTotal: (data: any) => {
    return getTotal<IEquipmentByEntityAndBrandInterface>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
  countEquipTotal: (data: any) => {
    return getManyTotal<IEquipmentByEntityAndBrandInterface>(
      EQUIPMENT_TABLE_CONFIG.groupByField!,
      originalData,
    ).toString();
  },
});

// Método para agrupar los equipos de un arreglo por entidad, marca y modelo además cuenta la cantidad de cada grupo.
// Devuelve un arreglo de objetos, cada objeto tiene cuatro propiedades: legalPerson, brand, model y count.
export function equipmentsByEntityAndModelPartialCalc(
  originalData: IEquipmentReportData[],
): { legalPerson: string; brand: string; model: string; count: number }[] {
  const entityCountMap = new Map<
    string,
    { brand: string; model: string; count: number }
  >();

  originalData.forEach((item: IEquipmentReportData): void => {
    const key: string = `${item.legalPerson.name}-${item.classifier.brand.name}-${item.classifier.model.name}`;
    const currentCount: number = entityCountMap.get(key)?.count || 0;
    entityCountMap.set(key, {
      brand: item.classifier.brand.name,
      model: item.classifier.model.name,
      count: currentCount + 1,
    });
  });

  return Array.from(entityCountMap.entries()).map(([key, value]) => {
    const [legalPerson, brand, model] = key.split('-');
    return {
      legalPerson,
      brand,
      model,
      count: value.count,
    };
  });
}
