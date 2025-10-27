import { Injectable, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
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
import { UploadService } from '@shared/components/upload/upload.service';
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
import { firstValueFrom } from 'rxjs';
import { InventaryEquipmentCreateDto } from '../class/inventary-equipment-create.dto';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { LegalPersonService } from '@shared/services/legalPerson.service';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';
import { ETankCapacityControl } from '@shared/controls/e-tank-capacity.control';

@Injectable()
export class ModalPresenter extends FormGroup<ICreateFormEquipment> {
  //Classifier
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

  // UOM
  uomDataSource: IDatasourceAC<IPaginateOutDTO<IUOM>> | undefined;
  uomMassDataSource: IDatasourceAC<IPaginateOutDTO<IUOM>> | undefined;
  uomBaseFields = ['uom.name'];
  uomBaseFieldValue = '';
  uomNetWeightFieldValue = '';
  uomGrossWeightFieldValue = '';
  uomEngineFieldValue = '';

  // LegalPerson
  legalPersonDataSource:
    | IDatasourceAC<IPaginateOutDTO<ILegalPerson>>
    | undefined;

  legalPersonFields = ['name'];
  legalPersonCurrentValue = '';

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

  public uploadService: UploadService = inject(UploadService);

  public legalPersonService: LegalPersonService = inject(LegalPersonService);

  constructor() {
    super(
      {
        // Classifier Data
        classifier: new FormControl<IClasEq>({} as IClasEq, {
          nonNullable: true,
          validators: [AiValidators.isObjectValidator],
        }),

        // Numero de inventario
        noInventary: new ENoIControl(),

        // Matricula
        tuition: new ETuitionControl(),

        // Año de referencia
        manofactureYear: new EManofactureControl(),

        // Año de puesta en marcha
        startUp: new EStartUpControl(),

        //Valor inicial
        initialValue: new EInitialValueControl(),

        //VIN
        vin: new EVinControl(),

        // Número de serie
        sNumber: new ESNumberControl(),

        //Situación actual
        currentSituation: new FormControl<IActSit | undefined>(undefined, {
          nonNullable: true,
          validators: [
            Validators.required,
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }),

        // Valor de adquisición
        adqValue: new EAdqValueControl(),

        // Precio
        price: new EPriceControl(),

        // Original
        original: new EOriginalControl(),

        // Parámetro fundamental
        fundamental: new EFundamentalControl(),

        // Estado técnico
        technicalState: new FormControl<ITechStates | undefined>(undefined, {
          nonNullable: true,
          validators: [
            Validators.required,
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }),

        // Peso neto
        weigth: new EWeigthControl(),

        // Peso bruto
        weigthG: new EWeigthGControl(),

        // vida util
        useLife: new EUseLifeControl(),

        // UM de peso neto
        uomW: new FormControl<IUOM | undefined>(undefined, {
          nonNullable: true,
          validators: [Validators.required],
        }),

        // Provincia
        province: new FormControl<IProvince | undefined>(undefined, {
          nonNullable: true,
          validators: [
            Validators.required,
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }),

        // UM de parámetro fundamental
        uomPF: new FormControl<IUOM | undefined>(undefined, {
          nonNullable: true,
          validators: [Validators.required],
        }),

        // UM de peso bruto
        uomWG: new FormControl<IUOM | undefined>(undefined, {
          nonNullable: true,
          validators: [Validators.required],
        }),

        //Observaciones
        observation: new EObservationControl(),

        //Capacidad del tanquie
        tankCapacity: new ETankCapacityControl(),

        //Entidad
        legalPerson: new FormControl<ILegalPerson | undefined>(undefined, {
          nonNullable: true,
          validators: [
            Validators.required,
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }),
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
    this.loadMassUom();
    this.loadTypeMotor();
    this.loadLegalPerson();
  }

  get equipmentDataForm(): InventaryEquipmentCreateDto {
    return new InventaryEquipmentCreateDto(this.value);
  }

  fillData(data: IInventaryEquipment): void {
    this.controls['currentSituation'].setValue(data.currentSituation);
    this.controls['technicalState'].setValue(data.technicalState);
    this.controls['province'].setValue(data.province);
    this.controls['uomPF'].setValue(data.uomPF);
    this.controls['uomW'].setValue(data.uomW);
    this.controls['uomWG'].setValue(data.uomWG);
    this.controls['original'].setValue(data.original);

    this.loadFirst(data);
    this.loadSecond(data);
    this.loadThird(data);

    this.controls['startUp'].setValue(data.startUp);
    this.controls['adqValue'].setValue(data.adqValue);

    this.controls['initialValue'].setValue(data.initialValue);
    this.controls['tankCapacity'].setValue(data.tankCapacity);

    if (data.sNumber != null) {
      this.controls['sNumber'].setValue(data.sNumber);
    }

    this.controls['observation'].setValue(data.observation);
    this.controls['legalPerson'].setValue(data.legalPerson);

    this.controls['tuition'].setValue(data.tuition);
  }

  loadFirst(data: IInventaryEquipment) {
    this.controls['classifier'].setValue(data.classifier);
    this.controls['noInventary'].setValue(data.noInventary);
  }

  loadSecond(data: IInventaryEquipment) {
    this.controls['fundamental'].setValue(data.fundamental);
    this.controls['price'].setValue(data.price);
  }

  loadThird(data: IInventaryEquipment) {
    this.controls['manofactureYear'].setValue(data.manofactureYear);
    this.controls['vin'].setValue(data.vin);
    this.controls['useLife'].setValue(data.useLife);
    this.controls['weigth'].setValue(data.weigth);
    this.controls['weigthG'].setValue(data.weigthG);
  }

  bruteForceFormClean() {}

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

  loadMassUom() {
    this.uomMassDataSource = {
      load: (options: IPaginateDTO) => {
        const filter = {
          field: 'uomType.id',
          operation: 'IN' as AllowedOperation,
          values: ['68427b3c-660b-45f9-98b7-ee43f9fa8310'],
        };
        options.orSearchFields?.push(filter);

        return this.uomService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadLegalPerson() {
    this.legalPersonDataSource = {
      load: (options: IPaginateDTO) => {
        return this.legalPersonService.findAllPagination(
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

  legalPersonShowExpression(legalPerson: ILegalPerson): string {
    if (!legalPerson) return '';
    return `${legalPerson?.name}`;
  }

  async test(): Promise<void> {
    console.log('Esto se llama cuando?...', this.uploadService.getFileSub());
    const data = await firstValueFrom(
      this.uploadService.uploadFile(this.uploadService.getFileSub()[0]),
    );

    console.log('Esto es llamado cuando?...', data);
  }
}
