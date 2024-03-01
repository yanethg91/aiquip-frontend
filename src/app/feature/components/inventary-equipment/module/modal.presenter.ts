import { Injectable } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ICreateFormEquipment } from '@shared/interfaces/create-form-equipment';
import { ILegalPerson } from '../interface/legal-person.interface';
import { IProvince } from '../interface/province.interface';
import { ITechStates } from '@feature/components/tech-states/interfaces/tech-states.interface';
import { IActSit } from '@feature/components/act-sit/interfaces/act-sit.interface';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { IUom } from '../interface/uom.interface';
import { ENoIControl } from '@shared/controls/e-no-inventary.control';
import { EOriginalControl } from '@shared/controls/e-original.control';
import { EVinControl } from '@shared/controls/e-vin.control';
import { ETuitionControl } from '@shared/controls/e-tuition.control';
import { ESNumberControl } from '@shared/controls/e-snumber.control';
import { EFundamentalControl } from '@shared/controls/e-fundamental.control';
import { EAdqValueControl } from '@shared/controls/e-adq-value.control';
import { EManofactureControl } from '@shared/controls/e-manofacture.control';
import { EStartUpControl } from '@shared/controls/e-start-up.control';
import { EWeigthControl } from '@shared/controls/e-weigth.control';
import { EObservationControl } from '@shared/controls/e-observation.control';
import { EPriceControl } from '@shared/controls/e-price.control';
import { EWeigthGControl } from '@shared/controls/e-weigth-gross.contro';
import { EUseLifeControl } from '@shared/controls/e-use-life.control';
import { EBrandModelControl } from '@shared/controls/e-brand-model-engine.control';
import { EPowerControl } from '@shared/controls/e-power.control';
import { ESNumberEControl } from '@shared/controls/e-serial-number-engine.control';
import { EAmperageControl } from '@shared/controls/e-amperage.control';
import { EExtentControl } from '@shared/controls/e-extent.control';
import { EQuantityBControl } from '@shared/controls/e-quantityb.control';
import { EQuantityTControl } from '@shared/controls/e-quantityt.control';
import { ERinControl } from '@shared/controls/e-rin.control';
import { EVoltageControl } from '@shared/controls/e-voltage.control';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { BrandService } from '@feature/components/brands/brands.service';
import { IBrand } from '@feature/components/brands/interfaces/brands.interface';
import { CountryService } from '@feature/components/clas-eq/country.service';
import { ICountry } from '@feature/components/clas-eq/interface/country.interface';
import { EquipTypesService } from '@feature/components/equip-types/equip-types.service';
import { IEquipTypes } from '@feature/components/equip-types/interfaces/equip-types.interface';
import { GestModelsService } from '@feature/components/gest-models/gest-models.service';
import { IGestModels } from '@feature/components/gest-models/interfaces/gest-models.interface';
import { IMachineryType } from '@feature/components/machinery-type/interfaces/machinery-type.interface';
import { MachineryTypeService } from '@feature/components/machinery-type/machinery-type.service';
import { InventaryEquipmentCreateDto } from '../class/inventary-equipment-create.dto';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';

@Injectable()
export class ModalPresenter extends FormGroup<ICreateFormEquipment> {
  fieldValueC = '';
  classifierDataSource: IDatasourceAC<IPaginateOutDTO<IClasEq>> | undefined;

  fieldsClassifier = ['IClasEq.code'];
  fieldValueE = '';
  equipmentTypeDataSource:
    | IDatasourceAC<IPaginateOutDTO<IEquipTypes>>
    | undefined;

  fieldsEquipmentType = ['equipmentType.name'];

  fieldValueCo = '';
  countryDataSource: IDatasourceAC<IPaginateOutDTO<ICountry>> | undefined;

  fieldsCountry = ['country.name'];

  fieldValuePr = '';
  provinceDataSource: IDatasourceAC<IPaginateOutDTO<IProvince>> | undefined;

  fieldsProvince = ['province.name'];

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

  constructor(
    private classifierService: ClasEqService,
    private countryService: CountryService,
    private brandService: BrandService,
    private modelService: GestModelsService,
    private machineryTypeService: MachineryTypeService,
    private equipmentTypeService: EquipTypesService, // private provinceService: ProvinceService
  ) {
    super({
      // Falta annadir validacion de campos Unicos
      adqValue: new EAdqValueControl(), // valor de adquisición
      amperage: new EAmperageControl(),
      brandModelE: new EBrandModelControl(), // Marca
      classifier: new FormControl<IClasEq>({} as IClasEq, {
        nonNullable: true,
      }), // codigo
      currentSituation: new FormControl<IActSit>({} as IActSit, {
        nonNullable: true,
      }), // situacion actual
      extent: new EExtentControl(),
      fundamental: new EFundamentalControl(), // parámetro fundamental
      legalPerson: new FormControl<ILegalPerson>({} as ILegalPerson, {
        nonNullable: true,
      }),
      manofactureYear: new EManofactureControl(), // Año de referencia
      noInventary: new ENoIControl(), // Numero de inventario
      original: new EOriginalControl(), // Original
      observation: new EObservationControl(), // Observaciones
      price: new EPriceControl(), // Precio
      power: new EPowerControl(),
      powerUpm: new FormControl<IUom>({} as IUom, { nonNullable: true }),
      province: new FormControl<IProvince>({} as IProvince, {
        nonNullable: true,
      }), // Provincia
      quantityT: new EQuantityTControl(),
      quantityB: new EQuantityBControl(),
      rin: new ERinControl(),
      startUp: new EStartUpControl(), // año de puesta en marcha
      sNumber: new ESNumberControl(), // número de serie
      sNumberE: new ESNumberEControl(),
      tuition: new ETuitionControl(), // Matricula
      technicalState: new FormControl<ITechStates>({} as ITechStates, {
        nonNullable: true,
      }), // estado técnico
      uomPF: new FormControl<IUom>({} as IUom, { nonNullable: true }), // UM de provincia
      uomW: new FormControl<IUom>({} as IUom, { nonNullable: true }), // UM
      uomWG: new FormControl<IUom>({} as IUom, { nonNullable: true }),
      uselife: new EUseLifeControl(), // vida util
      vin: new EVinControl(), // VIN
      voltage: new EVoltageControl(),
      weigth: new EWeigthControl(), // Peso neto
      weigthG: new EWeigthGControl(), // Peso bruto
    });
    this.loadClassifier();
  }

  get equipmentDataForm(): InventaryEquipmentCreateDto {
    return new InventaryEquipmentCreateDto(this.value);
  }

  fillData(data: IInventaryEquipment): void {
    this.patchValue(data);
  }

  hasErrorByControl(
    field: keyof ICreateFormEquipment,
    errorName: string,
  ): boolean {
    return this.controls[field].hasError(errorName);
  }

  loadClassifier() {
    this.classifierDataSource = {
      load: (options: IPaginateDTO) => {
        return this.classifierService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  showExprC(classifier: IClasEq): string {
    if (!classifier) return '';
    return `${classifier?.code}`;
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
