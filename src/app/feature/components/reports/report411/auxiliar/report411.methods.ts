import { IReport411Interface } from '@feature/components/reports/report411/auxiliar/report411.interface';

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
  originalData: IReport411Interface[],
) {
  let index = originalData.indexOf(data as IReport411Interface);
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
  originalData: IReport411Interface[],
) {
  let total = 0;
  for (const element of originalData) {
    total += element.count;
  }
  return total;
}
