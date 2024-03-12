import { IInventaryEquipment } from '../interface/inventary-equipment.interface';

export class InventaryEquipmentCreateDto {
  public classifier?: string; // OBJECT ID
  public noInventary: number;
  public original: boolean;
  public vin: string;
  public tuition: string;
  public sNumber: string;
  public fundamental: number;
  public uomPF?: string; // OBJECT ID
  public manofactureYear: number;
  public startUp: number;
  public adqValue: number;
  public weigth: number;
  public uomW?: string; // OBJECT ID
  public useLife: number;
  public price: number;
  public weigthG: number;
  public uomWG?: string; // OBJECT ID
  public observation: string;
  // public sNumberE?: string;
  // public brandModelE?: string;
  // public power?: number;
  // public powerUom?: IUOM;
  // public extent?: string;
  // public rin?: number;
  // public quantityT?: number;
  // public voltage?: number;
  // public amperage?: number;
  // public quantityB?: number;
  public currentSituation?: string; // OBJECT ID
  public technicalState?: string; // OBJECT ID
  // public legalPerson?: ILegalPerson;
  public province?: string; // OBJECT ID

  // Añadir equipmentType
  // A;adir model

  constructor(element?: Partial<IInventaryEquipment>) {
    this.classifier = element?.classifier ? element?.classifier.id : undefined; // Clasificador
    this.noInventary = element?.noInventary ? +element?.noInventary : 0; // Numero de inventario
    this.original = element?.original ?? false; // ??
    this.vin = element?.vin ?? ''; // VIN
    this.tuition = element?.tuition ?? ''; // Matricula
    this.sNumber = element?.sNumber ?? ''; // N'umero de serie 1
    this.fundamental = element?.fundamental ? +element?.fundamental : 0; // ??
    this.uomPF = element?.uomPF ? element?.uomPF.id : undefined; // Unidad de medida 1
    this.manofactureYear = element?.manofactureYear
      ? +element?.manofactureYear
      : 0; // Anno de creacion
    this.startUp = element?.startUp ? +element?.startUp : 0; // Inicio
    this.adqValue = element?.adqValue ? +element?.adqValue : 0; // Valor de adquisición
    this.weigth = element?.weigth ? +element?.weigth : 0; // Peso
    this.uomW = element?.uomW ? element?.uomW.id : undefined; // Unidad de medida del peso
    this.useLife = element?.useLife ? +element?.useLife : 0; // Vida util
    this.price = element?.price ? +element?.price : 0; // Precio
    this.weigthG = element?.weigthG ? +element?.weigthG : 0; // Segundo peso
    this.uomWG = element?.uomWG ? element?.uomWG.id : undefined; // Unidad de medida del segundo peso
    this.observation = element?.observation ?? ''; // Observaciones
    // this.sNumberE = element?.sNumberE ?? ''; // Numero de serie 2
    // this.brandModelE = element?.brandModelE ?? ''; // Marca
    // this.power = element?.power ?? 0; // Poder
    // this.extent = element?.extent ?? ''; // ??
    // this.rin = element?.rin ?? 0; // Llanta
    // this.quantityT = element?.quantityT ?? 0; // ??
    // this.voltage = element?.voltage ?? 0; // Voltaje
    // this.amperage = element?.amperage ?? 0; // Amperage
    // this.quantityB = element?.quantityB ?? 0; // ??
    this.currentSituation = element?.currentSituation
      ? element?.currentSituation.id
      : undefined; // Situacion actual
    this.technicalState = element?.technicalState
      ? element?.technicalState.id
      : undefined; // Estado tecnico
    // this.legalPerson = element?.legalPerson; // Persona a cargo
    this.province = element?.province ? element?.province.id : undefined; // Provincia
  }
}
