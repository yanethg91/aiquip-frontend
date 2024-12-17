import { IInventaryEquipment } from '@feature/components/inventary-equipment/interface/inventary-equipment.interface';

export interface IUnsubscribeTech {
  readonly id: string;
  readonly requestDate: string;
  readonly approvalDate: string;
  readonly description: string;
  readonly technicalParametersBaseEquipment: string;
  readonly baseParametersOther: string;
  readonly baseParametersAttachment: string;
  readonly madeBy: string;
  readonly approvedBy: string;
  readonly updatedDate: string;
  readonly amountMade: number;
  readonly stoppageDate: string;
  readonly repairCost: number;
  readonly technicalEvaluation: string;
  readonly economicEvaluation: string;
  readonly commissionConclusions: string;
  readonly destination: string;
  readonly commissionPresident: string;
  readonly presidentDate: string;
  readonly companyDirector: string;
  readonly directorDate: string;
  readonly financialChief: string;
  readonly financialChiefDate: string;
  readonly teamManager: string;
  readonly teamManagerDate: string;
  readonly reparationEntityDirector: string;
  readonly reparationEntityDirectorDate: string;
  readonly equipment: IInventaryEquipment;
}
