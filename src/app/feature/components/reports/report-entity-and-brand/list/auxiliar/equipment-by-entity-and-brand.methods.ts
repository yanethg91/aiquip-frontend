import { IEquipmentByEntityAndBrandInterface } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';

export function getPartial<T>(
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

export function getMany<T>(
  data: any,
  field: string,
  checkField: string,
  originalData: IEquipmentByEntityAndBrandInterface[],
) {
  let index = originalData.indexOf(data as IEquipmentByEntityAndBrandInterface);
  let total = 0;

  while (
    index >= 0 &&
    (originalData as any)[index][checkField] == data[checkField]
  ) {
    total += (originalData as any)[index].count;
    index--;
  }
  return total;
}

export function getTotal<T>(field: string, originalData: T[]) {
  let total = 0;
  for (const element of originalData) {
    total += 1;
  }
  return total;
}

export function getManyTotal<T>(
  field: string,
  originalData: IEquipmentByEntityAndBrandInterface[],
) {
  let total = 0;
  for (const element of originalData) {
    total += element.count;
  }
  return total;
}
