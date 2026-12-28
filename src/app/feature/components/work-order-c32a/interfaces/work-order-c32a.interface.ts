export interface IWorkOrderC32A {
  readonly id: string;
  readonly entityCode: string;
  readonly year: string;
  readonly month: string;
  readonly brigade: string;
  readonly data?: { kmDia?: number; tripCount?: number; capacityTons?: number };
}
