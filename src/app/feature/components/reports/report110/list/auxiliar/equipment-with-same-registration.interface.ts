export interface IEquipmentsWithSameRegistration {
  tuition: string;
  legalPerson: string;
  count: number;
}
export interface IEquipmentReportData {
  tuition: string;
  legalPerson: {
    name: string;
  };
}
