import { IActSit } from '@feature/components/act-sit/interfaces/act-sit.interface';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { ITechStates } from '@feature/components/tech-states/interfaces/tech-states.interface';
import { IProvince } from '@shared/interfaces/province.interface';
import { IUOM } from '@shared/interfaces/uom.interface';
import { IBatteryData } from './battery-data.interface';
import { IEngineData } from './engine-data.interface';
import { IWheelData } from './wheel-data.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';

export interface IInventaryEquipment {
  readonly id: string;
  readonly classifier: IClasEq;
  readonly noInventary: number;
  readonly original: boolean;
  readonly vin: string;
  readonly tuition: string;
  readonly sNumber: string | undefined;
  readonly fundamental: number;
  readonly uomPF: IUOM;
  readonly manofactureYear: number;
  readonly startUp: number;
  readonly adqValue: number;
  readonly weigth: number;
  readonly initialValue: number;
  readonly uomW: IUOM;
  readonly useLife: number;
  readonly price: number;
  readonly weigthG: number;
  readonly uomWG: IUOM;
  readonly observation: string;
  readonly sNumberE?: string;
  // readonly brandModelE?: string;
  readonly currentSituation: IActSit;
  readonly technicalState: ITechStates;
  readonly legalPerson?: ILegalPerson;
  readonly province?: IProvince;
  readonly tankCapacity: string;
  readonly equipmentBattery?: IBatteryData[];
  readonly equipmentEngine?: IEngineData[];
  readonly equipmentWheel?: IWheelData[];
  readonly isBlocked?: boolean;
  readonly isDecommissioned?: boolean; // Si es baja o no
  readonly downgradeDate?: string | null; // Fecha de aprobacion de la baja
  readonly downgradeType?: string | null; // Tipo de baja que se le dió

  readonly documentIds?: string[] | null; // Ids de los documentos/imagenes almacenados en MinIO relacionados al equipo
}
