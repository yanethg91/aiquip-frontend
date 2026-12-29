export interface IWorkOrderC32ACreate {
  entityCode: string;
  year: string;
  month: string;
  brigade: string;
  /** RF-EXP-12: km del dia y datos de transporte (payload data del backend). */
  data?: { kmDia?: number; tripCount?: number; capacityTons?: number };
}
