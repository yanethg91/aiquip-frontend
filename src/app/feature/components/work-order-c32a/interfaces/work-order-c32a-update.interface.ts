export interface IWorkOrderC32AUpdate {
  id: string;
  entityCode: string;
  year: string;
  month: string;
  brigade: string;
  data?: { kmDia?: number; tripCount?: number; capacityTons?: number };
}
