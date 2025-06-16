import { ILegalPerson } from './legalPerson.interface';

export interface IStructure {
  id: string;
  parentId?: string;
  organizationId?: string;
  attendedById?: string;
  legalPerson: ILegalPerson;
  parentChildren?: IStructure[];
  organizationChildren?: IStructure[];
  attendedByChildren?: IStructure[];
  migrationId?: number;
}
