export interface IManageFilteredReportInterface {
  readonly id: string;
  creationYear: number;
  validityYear: number;
  readonly abstract: string;
  readonly legalPerson: ILegalPersonInterface;
  readonly noInventary: string;
  readonly province: IProvinceInterface;
  readonly tuition: string;
  readonly sNumber: string;
  readonly currentSituation: ICurrentSituationInterface;
  readonly classifier: IClassifierInterface;
  readonly engineType: IEngineTypeInterface;
  readonly fundamental: string;
  readonly manofactureYear: string;
  readonly startUp: string;
  readonly technicalState: ITechnicalStateInterface;
  readonly adqValue: string;
  readonly useLife: string;
  readonly vin: string;
  readonly price: string;
  readonly weigth: string;
  readonly weigthG: string;
  readonly uomW?: IUomWInterface;
  readonly uomWG?: IUomWGInterface;
  readonly uomPF?: IUomPFInterface;
  readonly equipmentEngine: IEquipmentEngineInterface;
  readonly wheel?: IEquipmentWheelInterface;
  readonly battery?: IEquipmentBatteryInterface;
  readonly transferNumber: string;
  readonly transferRequestDate: string;
  readonly transferStatus: string;
  readonly transferType: string;
  readonly legalPersonIssuing: string;
  readonly legalPersonReceiving: string;
  readonly lowTechnicalRequestDate: string;
  readonly lowTechnicalStatus: string;
  readonly lowApprovedDate: string;
  readonly lowApprovedStatus: string;
  readonly legalPersonParent: string;
  readonly residualValue?: IDepreciationInterface;
}

interface ILegalPersonInterface {
  readonly name: string;
  readonly registryCode?: string;
  readonly organization?: IStructureInterface;
  readonly municipality?: IMunicipalityInterface;
  readonly parent: IStructureInterface;
}

interface IStructureInterface {
  readonly organization: ILegalPersonInterface;
  readonly parent: IStructureInterface;
}

interface IMunicipalityInterface {
  readonly name: string;
}

interface IProvinceInterface {
  readonly name: string;
  readonly country: ICountryInterface;
}

interface ICountryInterface {
  readonly name: string;
}

interface IClassifierInterface {
  readonly code: string;
  readonly equipmentType: IEquipmentTypeInterface;
  readonly brand: IBrandInterface;
  readonly model: IModelInterface;
  readonly machinaryType: IMachinaryTypeInterface;
}

interface IEquipmentTypeInterface {
  readonly name: string;
}

interface IBrandInterface {
  readonly name: string;
}

interface IModelInterface {
  readonly name: string;
}

interface IMachinaryTypeInterface {
  readonly name: string;
}

interface ICurrentSituationInterface {
  readonly name: string;
}

interface IEquipmentEngineInterface {
  readonly serialNumber: string;
  readonly power: string;
  readonly brandModel: string;
  readonly engineType: IEngineTypeInterface;
}

interface IEngineTypeInterface {
  readonly name: string;
}

interface ITechnicalStateInterface {
  readonly name: string;
}

interface IUomWInterface {
  readonly name: string;
}

interface IUomWGInterface {
  readonly name: string;
}

interface IUomPFInterface {
  readonly name: string;
}

interface IEquipmentWheelInterface {
  readonly rin: string;
  readonly measure: string;
  readonly amount: string;
}

interface IEquipmentBatteryInterface {
  readonly amount: string;
  readonly amperage: string;
  readonly voltage: string;
}

interface IDepreciationInterface {
  readonly residualValue: string;
}
