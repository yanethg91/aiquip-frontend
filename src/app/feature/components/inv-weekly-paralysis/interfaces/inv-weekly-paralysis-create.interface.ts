export interface IInvWeeklyParalysisCreate {
  entityCode: string;
  typeCode: string;
  weekNumber: number;
  year: string;
  totalInventory: number;
  paralyzedInventory: number;
  activePark: number;
}
