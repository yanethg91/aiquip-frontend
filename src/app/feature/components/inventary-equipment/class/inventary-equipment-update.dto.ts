import { IInventaryEquipment } from '../interface/inventary-equipment.interface';

export class InventaryEquipmentUpdateDto {
  public id: string;
  public classifier?: string; // OBJECT ID
  public noInventary: number;
  public original: boolean;
  public vin?: string | null;
  public tuition: string | null;
  public sNumber: string | null;
  public fundamental: number;
  public uomPF?: string; // OBJECT ID
  public manofactureYear: number;
  public startUp: number;
  public adqValue: number;
  public weigth: number | null;
  public uomW?: string; // OBJECT ID
  public useLife?: number | null;
  public price: number | null;
  public weigthG: number | null;
  public initialValue: number | null;
  public uomWG?: string; // OBJECT ID
  public observation?: string | null;
  public currentSituation?: string; // OBJECT ID
  public technicalState?: string; // OBJECT ID
  public legalPerson?: string; // OBJECT ID
  public province?: string; // OBJECT ID
  public tankCapacity: number;
  public technicalDowngradeRequest?: string | null; // OBJECT ID
  public transferDowngradeRequest?: string | null; // OBJECT ID
  public isDecommissioned: boolean; // Si es baja o no
  public downgradeDate: string | null; // Fecha en que fue dado de baja
  public downgradeType: string | null; // Tipo de baja en que fue dado
  public documentIds: string[] | null = [];

  constructor(element?: Partial<IInventaryEquipment>) {
    this.id = element!.id!;
    this.classifier = element?.classifier ? element?.classifier.id : undefined; // Clasificador
    this.noInventary = element?.noInventary ? +element?.noInventary : 0; // Numero de inventario
    this.original = element?.original ?? false; // ??
    this.vin = element?.vin ?? null; // VIN
    this.initialValue = element?.initialValue ? +element?.initialValue : null; // InitialValue
    this.tuition = element?.tuition ?? null; // Matricula
    this.sNumber = element?.sNumber ?? null; // N'umero de serie
    this.fundamental = element?.fundamental ? +element?.fundamental : 0; // ??
    this.uomPF = element?.uomPF ? element?.uomPF.id : undefined; // Unidad de medida 1
    this.manofactureYear = element?.manofactureYear
      ? +element?.manofactureYear
      : 0; // Anno de creacion
    this.startUp = element?.startUp ? +element?.startUp : 0; // Inicio
    this.adqValue = element?.adqValue ? +element?.adqValue : 0; // Valor de adquisición
    this.weigth = element?.weigth ? +element?.weigth : null; // Peso
    this.uomW = element?.uomW ? element?.uomW.id : undefined; // Unidad de medida del peso
    this.useLife = element?.useLife ? +element?.useLife : null; // Vida util
    this.price = element?.price ? +element?.price : null; // Precio
    this.weigthG = element?.weigthG ? +element?.weigthG : null; // Segundo peso
    this.uomWG = element?.uomWG ? element?.uomWG.id : undefined; // Unidad de medida del segundo peso
    this.observation = element?.observation ?? null; // Observaciones
    this.currentSituation = element?.currentSituation
      ? element?.currentSituation.id
      : undefined; // Situacion actual
    this.technicalState = element?.technicalState
      ? element?.technicalState.id
      : undefined; // Estado tecnico
    this.legalPerson = element?.legalPerson
      ? element?.legalPerson.id
      : undefined; // Entidad
    this.province = element?.province ? element?.province.id : undefined; // Province
    this.tankCapacity = element?.tankCapacity ? +element?.tankCapacity : 0; // Capacidad del tanque
    this.isDecommissioned = element?.isDecommissioned ?? false; // Si es baja o no
    this.downgradeDate = element?.downgradeDate ?? null; // Fecha de la baja
    this.downgradeType = element?.downgradeType ?? null; // Tipo de baja
    this.documentIds = element?.documentIds ?? null;
  }
}
