/* eslint-disable max-len */

import { IEquipment } from '@feature/components/equipment/interface/equipment.interface';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import { IRequestForDowngradeStates } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/interface/request-for-downgrade-states.interface';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';

export interface ITechRequestResumen {
  id: string;
  issuingLegalPerson: ILegalPerson;
  requestDate: string;
  equipmentDirector: string;
  madeBy: IPeople;
  state: IRequestForDowngradeStates;
  downgradeType: ITechLowType;
  equipment: IEquipment;
}
