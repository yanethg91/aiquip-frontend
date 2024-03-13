import { Injectable, inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActSitService } from '@feature/components/act-sit/act-sit.service';
import { IActSit } from '@feature/components/act-sit/interfaces/act-sit.interface';
import { IBrand } from '@feature/components/brands/interfaces/brands.interface';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { ICountry } from '@feature/components/clas-eq/interface/country.interface';
import { IEquipTypes } from '@feature/components/equip-types/interfaces/equip-types.interface';
import { IGestModels } from '@feature/components/gest-models/interfaces/gest-models.interface';
import { IMachineryType } from '@feature/components/machinery-type/interfaces/machinery-type.interface';
import {
  ICurrentSituation,
  ITechnicalState,
} from '@feature/components/reports/report-107/list/auxiliar/equipment-without-serial.interface';
import { ITechStates } from '@feature/components/tech-states/interfaces/tech-states.interface';
import { TechStatesService } from '@feature/components/tech-states/tech-states.service';
import { ITypesMotor } from '@feature/components/types-motor/interfaces/types-motor.interface';
import { TypesMotorService } from '@feature/components/types-motor/types-motor.service';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { EAdqValueControl } from '@shared/controls/e-adq-value.control';
import { EFundamentalControl } from '@shared/controls/e-fundamental.control';
import { EInitialValueControl } from '@shared/controls/e-initial-value.control';
import { EManofactureControl } from '@shared/controls/e-manofacture.control';
import { ENoIControl } from '@shared/controls/e-no-inventary.control';
import { EObservationControl } from '@shared/controls/e-observation.control';
import { EOriginalControl } from '@shared/controls/e-original.control';
import { EPriceControl } from '@shared/controls/e-price.control';
import { ESNumberControl } from '@shared/controls/e-snumber.control';
import { EStartUpControl } from '@shared/controls/e-start-up.control';
import { ETuitionControl } from '@shared/controls/e-tuition.control';
import { EUseLifeControl } from '@shared/controls/e-use-life.control';
import { EVinControl } from '@shared/controls/e-vin.control';
import { EWeigthGControl } from '@shared/controls/e-weigth-gross.contro';
import { EWeigthControl } from '@shared/controls/e-weigth.control';
import { ICreateFormEquipment } from '@shared/interfaces/create-form-equipment';
import { IProvince } from '@shared/interfaces/province.interface';
import { IUOM } from '@shared/interfaces/uom.interface';
import { ProvinceService } from '@shared/services/province.service';
import { UomService } from '@shared/services/uom.service';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { InventaryEquipmentCreateDto } from '../class/inventary-equipment-create.dto';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';

@Injectable()
export class ModalPresenter extends FormGroup<ICreateFormEquipment> {
  fieldValueC = '';
  classifierDataSource: IDatasourceAC<IPaginateOutDTO<IClasEq>> | undefined;

  /** Auto complete */

  // Current situation
  currentSituationDataSource:
    | IDatasourceAC<IPaginateOutDTO<ICurrentSituation>>
    | undefined;

  fieldCurrentSituation = ['name', 'initials'];

  valueCurrentSituation = '';

  // Technical State
  technicalStateDataSource:
    | IDatasourceAC<IPaginateOutDTO<ITechStates>>
    | undefined;

  technicalStateFields = ['name', 'initials'];
  technicalStateCurrentValue = '';

  // Engine Type
  typeMotorStateDataSource:
    | IDatasourceAC<IPaginateOutDTO<ITypesMotor>>
    | undefined;

  typeMotorStateFields = ['name', 'initials'];
  typeMotorCurrentValue = '';

  // Province
  provinceDataSource: IDatasourceAC<IPaginateOutDTO<IProvince>> | undefined;
  provinceFields = ['province.name'];
  provinceFieldValue = '';

  // UOM 1
  uomDataSource: IDatasourceAC<IPaginateOutDTO<IUOM>> | undefined;
  uomBaseFields = ['uom.name'];

  // UOM
  uomBaseFieldValue = '';
  uomNetWeightFieldValue = '';
  uomGrossWeightFieldValue = '';
  uomEngineFieldValue = '';

  /** End Auto complete */

  fieldsClassifier = ['IClasEq.code'];
  fieldValueE = '';
  equipmentTypeDataSource:
    | IDatasourceAC<IPaginateOutDTO<IEquipTypes>>
    | undefined;

  fieldsEquipmentType = ['equipmentType.name'];

  fieldValueCo = '';
  countryDataSource: IDatasourceAC<IPaginateOutDTO<ICountry>> | undefined;

  fieldsCountry = ['country.name'];

  fieldValueMo = '';
  modelDataSource: IDatasourceAC<IPaginateOutDTO<IGestModels>> | undefined;

  fieldsModel = ['model.name'];

  fieldValueB = '';
  brandDataSource: IDatasourceAC<IPaginateOutDTO<IBrand>> | undefined;

  fieldsBrand = ['brand.name'];

  fieldValueMa = '';
  machineryTypeDataSource:
    | IDatasourceAC<IPaginateOutDTO<IMachineryType>>
    | undefined;

  fieldsMachineryType = ['machineryType.name'];

  public currentSituationService: ActSitService = inject(ActSitService);

  public technicalStateService: TechStatesService = inject(TechStatesService);

  public provinceService: ProvinceService = inject(ProvinceService);

  public uomService: UomService = inject(UomService);

  public typeMotorService: TypesMotorService = inject(TypesMotorService);

  constructor() {
    super(
      {
        // Classifier Data
        classifier: new FormControl<IClasEq>({} as IClasEq, {
          nonNullable: true,
          validators: [AiValidators.isObjectValidator],
        }),

        // Equipment data part 1
        noInventary: new ENoIControl(), // Numero de inventario
        tuition: new ETuitionControl(), // Matricula
        manofactureYear: new EManofactureControl(), // Año de referencia
        startUp: new EStartUpControl(), // año de puesta en marcha
        initialValue: new EInitialValueControl(),

        // Equipment data part 2
        vin: new EVinControl(), // VIN
        sNumber: new ESNumberControl(), // número de serie
        currentSituation: new FormControl<IActSit>({} as IActSit, {
          nonNullable: true,
        }), // situacion actual
        adqValue: new EAdqValueControl(), // valor de adquisición
        price: new EPriceControl(), // Precio

        // Equipment data part 3
        original: new EOriginalControl(), // Original
        fundamental: new EFundamentalControl(), // parámetro fundamental
        technicalState: new FormControl<ITechStates>({} as ITechStates, {
          nonNullable: true,
          validators: [AiValidators.isObjectValidator],
        }), // estado técnico
        weigth: new EWeigthControl(), // Peso neto
        weigthG: new EWeigthGControl(), // Peso bruto

        // Equipment data part 4
        useLife: new EUseLifeControl(), // vida util
        uomW: new FormControl<IUOM>({} as IUOM, {
          nonNullable: true,
          validators: [AiValidators.isObjectValidator],
        }), // UM de peso
        province: new FormControl<IProvince>({} as IProvince, {
          nonNullable: true,
        }), // Provincia
        uomPF: new FormControl<IUOM>({} as IUOM, {
          nonNullable: true,
          validators: [AiValidators.isObjectValidator],
        }), // UM de provincia
        uomWG: new FormControl<IUOM>({} as IUOM, {
          nonNullable: true,
          validators: [AiValidators.isObjectValidator],
        }), // UM de peso goma

        // Equipoment 5
        observation: new EObservationControl(), // Observaciones

        // Falta annadir validacion de campos Unicos
        // amperage: new EAmperageControl(),
        // extent: new EExtentControl(),
        // legalPerson: new FormControl<ILegalPerson>({} as ILegalPerson, {
        //   nonNullable: true,
        // }),
        // power: new EPowerControl(),
        // powerUpm: new FormControl<IUOM>({} as IUOM, { nonNullable: true }),
        // quantityT: new EQuantityTControl(),
        // quantityB: new EQuantityBControl(),
        // rin: new ERinControl(),
        // sNumberE: new ESNumberEControl(), // numero serie de equipo
        // voltage: new EVoltageControl(),
      },
      {
        validators: AiValidators.checkDatesDifference(
          'manofactureYear',
          'startUp',
          'Test error',
        ),
      },
    );
    this.loadCurrentSituation();
    this.loadTechnicalState();
    this.loadProvince();
    this.loadUom();
    this.loadTypeMotor();
  }

  get equipmentDataForm(): InventaryEquipmentCreateDto {
    return new InventaryEquipmentCreateDto(this.value);
  }

  fillData(data: IInventaryEquipment): void {
    console.log('pos data');
    console.log(data.initialValue);
    this.controls['classifier'].patchValue(data.classifier);
    this.controls['noInventary'].patchValue(data.noInventary);
    this.controls['tuition'].patchValue(data.tuition);
    this.controls['manofactureYear'].patchValue(data.manofactureYear);
    this.controls['startUp'].patchValue(data.startUp);
    this.controls['initialValue'].patchValue(data.initialValue);
    this.controls['vin'].patchValue(data.vin);
    this.controls['sNumber'].patchValue(data.sNumber);
    this.controls['currentSituation'].patchValue(data.currentSituation);
    this.controls['adqValue'].patchValue(334);
    this.controls['price'].patchValue(data.price);
    this.controls['original'].patchValue(data.original);
    this.controls['fundamental'].patchValue(data.fundamental);
    this.controls['technicalState'].patchValue(data.technicalState);
    this.controls['weigth'].patchValue(data.weigth);
    this.controls['weigthG'].patchValue(data.weigthG);
    this.controls['useLife'].patchValue(data.useLife);
    this.controls['uomW'].patchValue(data.uomW);
    this.controls['province'].patchValue(data.province!);
    this.controls['uomPF'].patchValue(data.uomPF!);
    this.controls['uomWG'].patchValue(data.uomWG);
    this.controls['observation'].patchValue(data.observation);
    this.patchValue(data);
  }

  hasErrorByControl(
    field: keyof ICreateFormEquipment,
    errorName: string,
  ): boolean {
    return this.controls[field].hasError(errorName);
  }

  loadCurrentSituation() {
    this.currentSituationDataSource = {
      load: (options: IPaginateDTO) => {
        return this.currentSituationService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadProvince() {
    this.provinceDataSource = {
      load: (options: IPaginateDTO) => {
        return this.provinceService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadTypeMotor() {
    this.typeMotorStateDataSource = {
      load: (options: IPaginateDTO) => {
        return this.typeMotorService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadTechnicalState() {
    this.technicalStateDataSource = {
      load: (options: IPaginateDTO) => {
        return this.technicalStateService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadUom() {
    this.uomDataSource = {
      load: (options: IPaginateDTO) => {
        return this.uomService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  technicalStateShowExpression(technicalState: ITechnicalState): string {
    if (!technicalState) return '';
    return `${technicalState?.name}`;
  }

  currentSituationShowExpression(currentSituation: ICurrentSituation): string {
    if (!currentSituation) return '';
    return `${currentSituation?.name}`;
  }

  uomShowExpression(uom: IUOM): string {
    if (!uom) return '';
    return `${uom?.name}`;
  }

  typeMotorShowExpression(typeMotor: ITypesMotor): string {
    if (!typeMotor) return '';
    return `${typeMotor?.initials} - ${typeMotor?.name}`;
  }

  showExprE(equipmentType: IEquipTypes): string {
    if (!equipmentType) return '';
    return `${equipmentType?.name}`;
  }

  showExprCo(country: ICountry): string {
    if (!country) return '';
    return `${country?.name}`;
  }

  showExprMo(model: IGestModels): string {
    if (!model) return '';
    return `${model?.name}`;
  }

  showExprB(brand: IBrand): string {
    if (!brand) return '';
    return `${brand?.name}`;
  }

  showExprMa(machineryType: IMachineryType): string {
    if (!machineryType) return '';
    return `${machineryType?.name}`;
  }

  showExprPr(province: IProvince): string {
    if (!province) return '';
    return `${province?.name}`;
  }
}
