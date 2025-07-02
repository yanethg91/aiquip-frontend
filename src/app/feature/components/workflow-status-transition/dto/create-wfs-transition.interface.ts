export interface ICreateWfsTransition {
  readonly success: boolean;
  readonly createdCount: number;
  readonly skippedCount: number;
  readonly existingTechLowTypeIds?: string[] | null;
  readonly message?: string | null;
}
