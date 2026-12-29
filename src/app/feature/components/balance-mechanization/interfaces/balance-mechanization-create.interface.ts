export interface IBalanceMechanizationCreate {
  entityCode?: string;
  year: string;
  activities: { actividad: string; utMecanizada: number; utManual: number }[];
  notes?: string;
}
