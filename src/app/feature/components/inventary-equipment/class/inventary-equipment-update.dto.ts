import { IActSit } from '@feature/components/act-sit/interfaces/act-sit.interface';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { ITechStates } from '@feature/components/tech-states/interfaces/tech-states.interface';
import { IProvince } from '@shared/interfaces/province.interface';
import { IUom } from '../interface/uom.interface';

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
    public observation?: string,
    public currentSituation?: IActSit,
    public technicalState?: ITechStates,
    public province?: IProvince,
  ) {}
}
