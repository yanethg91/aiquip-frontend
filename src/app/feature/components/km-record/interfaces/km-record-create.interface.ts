export interface IKmRecordCreate {
  equipmentId: string;
  date: string;
  kmDia: number;
  tripCount?: number;
  capacityTons?: number;
  notes?: string;
}
