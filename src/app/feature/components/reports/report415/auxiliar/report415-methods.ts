import { IReport415FieldsInterface } from '@feature/components/reports/report415/auxiliar/report415-interface';

export function getTotal<T>(field: string, originalData: T[]) {
  let total = 0;
  for (const element of originalData) {
    total += 1;
  }
  return total;
}

// Same as above but use in partial calcs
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

export function getTotalSum<T extends IReport415FieldsInterface>(
  field: keyof T,
  originalData: T[],
): number {
  let total = 0;
  for (const element of originalData) {
    total += element[field] as number;
  }
  return total;
}

export function getAverage<T extends IReport415FieldsInterface>(
  field: keyof T,
  originalData: T[],
): number {
  let total = 0;
  for (const element of originalData) {
    total += element[field] as number;
  }
  return total / originalData.length;
}

export function getPartialSum<T extends IReport415FieldsInterface>(
  data: T,
  field: keyof T,
  checkField: keyof T,
  originalData: T[],
): number {
  let index = originalData.indexOf(data);
  let total = 0;

  while (index >= 0 && originalData[index][checkField] === data[checkField]) {
    total += originalData[index][field] as number;
    index--;
  }
  return total;
}
