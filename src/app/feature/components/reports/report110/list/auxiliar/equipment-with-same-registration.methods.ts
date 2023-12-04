// Method to get a specific total value from a column
import { IEquipmentReportData } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.interface';
import { IEquipmentsWithSameRegistration } from './equipment-with-same-registration.interface';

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
  originalData: IEquipmentsWithSameRegistration[],
) {
  let index = originalData.indexOf(data as IEquipmentsWithSameRegistration);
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
export function getManyTotal<T>(
  originalData: IEquipmentsWithSameRegistration[],
) {
  let total = 0;
  for (const element of originalData) {
    total += element.count;
  }
  return total;
}
