import { EntityOrganismModel } from '@feature/components/reports/reports-filtering/model/entity-organism.model';

export interface IDataTransferInterface {
  legalPersonIds: string[] | null;
  includeChilds: boolean | null;
  organismIds?: string[] | null;
  entityOrganismModel?: EntityOrganismModel[] | null;
}
