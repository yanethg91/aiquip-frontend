export interface IBalanceMechanizationUpdate {
  id: string;
  entityCode?: string;
  year?: string;
  activities?: { actividad: string; utMecanizada: number; utManual: number }[];
  notes?: string;
}
