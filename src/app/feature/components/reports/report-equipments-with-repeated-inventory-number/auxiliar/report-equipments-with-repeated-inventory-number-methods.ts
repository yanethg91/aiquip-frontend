import { IEquipmentsWithRepeatedInventoryNumberInterface } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-interface';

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
  originalData: IEquipmentsWithRepeatedInventoryNumberInterface[],
) {
  let index = originalData.indexOf(
    data as IEquipmentsWithRepeatedInventoryNumberInterface,
  );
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
  originalData: IEquipmentsWithRepeatedInventoryNumberInterface[],
) {
  let total = 0;
  for (const element of originalData) {
    total += element.count;
  }
  return total;
}
