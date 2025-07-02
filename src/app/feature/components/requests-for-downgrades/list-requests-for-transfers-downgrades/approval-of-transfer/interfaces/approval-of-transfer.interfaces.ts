/* eslint-disable max-len */

import { IEquipment } from '@feature/components/equipment/interface/equipment.interface';
import { IRequestForDowngradeStates } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/interface/request-for-downgrade-states.interface';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { IProvince } from '@shared/interfaces/province.interface';

export interface IRequestResumen {
  id: string;
  requestNumber: string;
  requestDate: string;
  saleValue: number;
  replacement: number;
  capRepair: number;
  applicantDirectorRol: string;
  applicantContRol: string;
  interestedDirectorRol: string;
  interestedContRol: string;
  reason: string;
  issuingLegalPerson: ILegalPerson;
  receivingLegalPerson: ILegalPerson;
  province: IProvince;
  state: IRequestForDowngradeStates;
  downgradeType: ITechLowType;
  equipment: IEquipment;
}
