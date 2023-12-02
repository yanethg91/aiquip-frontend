// Method to get a specific total value from a column
import { IEquipmentReportData } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.interface';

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
