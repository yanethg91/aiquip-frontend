import { IActSit } from '@feature/components/act-sit/interfaces/act-sit.interface';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { ITechStates } from '@feature/components/tech-states/interfaces/tech-states.interface';
import { ILegalPerson } from '../interface/legal-person.interface';
import { IUom } from '../interface/uom.interface';
import { IProvince } from '../interface/province.interface';

export class InventaryEquipmentUpdateDto {
  constructor(
    public id: string,
    public noInventary?: number,
    public classifier?: IClasEq,
    public original?: boolean,
    public vin?: string,
    public tuition?: string,
    public sNumber?: string,
    public fundamental?: number,
    public uomPF?: IUom,
    public manofactureYear?: number,
    public startUp?: number,
    public adqValue?: number,
    public weigth?: number,
    public uomW?: IUom,
    public useLife?: number,
    public price?: number,
    public weigthG?: number,
    public uomWG?: IUom,
    public observation?: string,
    public sNumberE?: string,
    public brandModelE?: string,
    public power?: number,
    public powerUom?: IUom,
    public extent?: string,
    public rin?: number,
    public quantityT?: number,
    public voltage?: number,
    public amperage?: number,
    public quantityB?: number,
    public currentSituation?: IActSit,
    public technicalState?: ITechStates,
    public legalPerson?: ILegalPerson,
    public province?: IProvince,
  ) {}
}
