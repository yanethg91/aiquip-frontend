// Method to get a specific total value from a column
import { IReport415Data } from './report415-interface';
import { IReport415 } from './report415-interface';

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
  originalData: IReport415[],
) {
  let index = originalData.indexOf(data as IReport415);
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
export function getManyTotal<T>(originalData: IReport415[]) {
  let total = 0;
  for (const element of originalData) {
    total += element.count;
  }
  return total;
}
