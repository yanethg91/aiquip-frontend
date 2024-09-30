import { IReportEquipByOsde } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.interface';

export function getTotal<T>(field: string, originalData: T[]) {
  let total = 0;
  for (const element of originalData) {
    total += 1;
  }
  return total;
}

export function getManyTotal<T>(
  field: string,
  originalData: IReportEquipByOsde[],
) {
  let total = 0;
  for (const element of originalData) {
    total += element.count;
  }
  return total;
}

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
  originalData: IReportEquipByOsde[],
) {
  let index = originalData.indexOf(data as IReportEquipByOsde);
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
