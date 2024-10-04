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

        noInventary: new ENoIControl(), // Numero de inventario
        tuition: new ETuitionControl(), // Matricula
        manofactureYear: new EManofactureControl(), // Año de referencia
        startUp: new EStartUpControl(), // año de puesta en marcha
        initialValue: new EInitialValueControl(),
        vin: new EVinControl(), // VIN
        sNumber: new ESNumberControl(), // número de serie
        currentSituation: new FormControl<IActSit | undefined>(undefined, {
          nonNullable: true,
          validators: [
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }), // situacion actual
        adqValue: new EAdqValueControl(), // valor de adquisición
        price: new EPriceControl(), // Precio
        original: new EOriginalControl(), // Original
        fundamental: new EFundamentalControl(), // parámetro fundamental
        technicalState: new FormControl<ITechStates | undefined>(undefined, {
          nonNullable: true,
          validators: [
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }), // estado técnico
        weigth: new EWeigthControl(), // Peso neto
        weigthG: new EWeigthGControl(), // Peso bruto
        useLife: new EUseLifeControl(), // vida util
        uomW: new FormControl<IUOM | undefined>(undefined, {
          nonNullable: true,
          validators: [
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }), // UM de peso
        province: new FormControl<IProvince | undefined>(undefined, {
          nonNullable: true,
          validators: [
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }), // Provincia
        uomPF: new FormControl<IUOM | undefined>(undefined, {
          nonNullable: true,
          validators: [],
        }), // UM de provincia
        uomWG: new FormControl<IUOM | undefined>(undefined, {
          nonNullable: true,
          validators: [],
        }), // UM de peso goma
        observation: new EObservationControl(), // Observaciones
        legalPerson: new FormControl<ILegalPerson | undefined>(undefined, {
          nonNullable: true,
          validators: [
            AiValidators.isObjectValidator,
            AiValidators.isAutoCompleteRequired,
          ],
        }), // legalPerson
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
    this.loadLegalPerson();
  }

  get equipmentDataForm(): InventaryEquipmentCreateDto {
    return new InventaryEquipmentCreateDto(this.value);
  }

  fillData(data: IInventaryEquipment): void {
    this.controls['currentSituation'].setValue(data.currentSituation);
    this.controls['technicalState'].patchValue(data.technicalState);
    this.controls['uomW'].patchValue(data.uomW);
    this.controls['province'].patchValue(data.province);
    this.controls['uomPF'].patchValue(data.uomPF);
    this.controls['uomWG'].patchValue(data.uomWG);
    this.controls['original'].patchValue(data.original);

    this.loadSecond(data);
    this.loadFirst(data);
    this.loadThird(data);

    this.controls['tuition'].patchValue(data.tuition);

    this.controls['startUp'].patchValue(data.startUp);
    this.controls['adqValue'].patchValue(data.adqValue);

    this.controls['initialValue'].setValue(data.initialValue);

    this.controls['sNumber'].patchValue(data.sNumber);

    this.controls['observation'].patchValue(data.observation);
    this.controls['legalPerson'].patchValue(data.legalPerson);
  }

  loadFirst(data: IInventaryEquipment) {
    this.controls['classifier'].patchValue(data.classifier);
    this.controls['noInventary'].patchValue(data.noInventary);
  }

  loadSecond(data: IInventaryEquipment) {
    this.controls['fundamental'].setValue(data.fundamental);
    this.controls['price'].setValue(data.price);
  }

  loadThird(data: IInventaryEquipment) {
    this.controls['manofactureYear'].patchValue(data.manofactureYear);
    this.controls['vin'].patchValue(data.vin);
    this.controls['useLife'].patchValue(data.useLife);
    this.controls['weigth'].patchValue(data.weigth);
    this.controls['weigthG'].patchValue(data.weigthG);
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
    console.log(this.uploadService.getFileSub());
    const data = await firstValueFrom(
      this.uploadService.uploadFile(this.uploadService.getFileSub()[0]),
    );

    console.log(data);
  }
}
