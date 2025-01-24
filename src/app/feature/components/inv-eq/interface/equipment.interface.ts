import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { IRequestsForTransfersDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfers-downgrades.interface';
import { IBrand } from '@feature/components/brands/interfaces/brands.interface';
import { IProvince } from '@shared/interfaces/province.interface';
import {
  ICurrentSituation,
  ITechnicalState,
} from '@feature/components/reports/report-107/list/auxiliar/equipment-without-serial.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { IEquipTypes } from '@feature/components/equip-types/interfaces/equip-types.interface';
import { IUom } from '@feature/components/equipment/interface/uom.interface';
import { IGestModels } from '@feature/components/gest-models/interfaces/gest-models.interface';
import {
  IEquipmentBattery,
  IEquipmentEngine,
  IEquipmentWheel,
} from '@shared/interfaces/equipment-components.interface';
import { IRequestsTechnicalDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';

export interface IEquipment {
  readonly id: string;
  readonly classifier: IClasEq;
  readonly noInventary: number;
  readonly original: boolean;
  readonly vin: string;
  readonly tuition: string;
  readonly sNumber: string;
  readonly fundamental: number;
  readonly uomPF: IUom;
  readonly manofactureYear: number;
  readonly startUp: number;
  readonly adqValue: number;
  readonly weigth: number;
  readonly uomW: IUom;
  readonly useLife: number;
  readonly price: number;
  readonly weigthG: number;
  readonly uomWG: IUom;
  readonly sobservation: string;
  readonly sNumberE: string;
  readonly brandModelE: IGestModels;
  readonly power: number;
  readonly powerUom: IUom;
  readonly extent: string;
  readonly rin: string;
  readonly quantityT: string;
  readonly voltage: number;
  readonly amperage: number;
  readonly quantityB: number;
  readonly brand: IBrand;
  readonly province: IProvince;
  readonly technicalState: ITechnicalState;
  readonly currentSituation: ICurrentSituation;
  readonly legalPerson: ILegalPerson;
  readonly equipmentType: IEquipTypes;
  readonly technicalDowngradeRequest: IRequestsTechnicalDowngrades;
  readonly transferDowngradeRequest: IRequestsForTransfersDowngrades;
  readonly equipmentBattery: IEquipmentBattery;
  readonly equipmentWheel: IEquipmentWheel;
  readonly equipmentEngine: IEquipmentEngine;
}
