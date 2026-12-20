export interface IInvWeeklyParalysis {
  readonly id: string;
  readonly entityCode: string;
  readonly typeCode: string;
  readonly weekNumber: number;
  readonly year: string;
  readonly totalInventory: number;
  readonly paralyzedInventory: number;
  readonly activePark: number;
}
