import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BrandService } from '@feature/components/brands/brands.service';
import { IBrand } from '@feature/components/brands/interfaces/brands.interface';
import { EquipTypesService } from '@feature/components/equip-types/equip-types.service';
import { IEquipTypes } from '@feature/components/equip-types/interfaces/equip-types.interface';
import { GestModelsService } from '@feature/components/gest-models/gest-models.service';
import { IGestModels } from '@feature/components/gest-models/interfaces/gest-models.interface';
import { IMachineryType } from '@feature/components/machinery-type/interfaces/machinery-type.interface';
import { MachineryTypeService } from '@feature/components/machinery-type/machinery-type.service';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { CBooleanControl } from '@shared/controls/c-boolean.control';
import { CCodeControl } from '@shared/controls/c-code.control';
import { ICreateFormClasEq } from '@shared/interfaces/create-form-clas-eq';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { ClassifierCreateDto } from '../class/classifier-create.dto.class';
import { CountryService } from '../country.service';
import { IClasEq } from '../interface/clas-eq.interface';
import { ICountry } from '../interface/country.interface';

@Injectable()
export class ModalPresenter extends FormGroup<ICreateFormClasEq> {
  fieldValueE = '';
  equipmentTypeDataSource:
    | IDatasourceAC<IPaginateOutDTO<IEquipTypes>>
    | undefined;

  fieldsEquipmentType = ['equipmentType.name'];

  fieldValueC = '';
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
  constructor(
    private countryService: CountryService,
    private brandService: BrandService,
    private modelService: GestModelsService,
    private machineryTypeService: MachineryTypeService,
    private equipmentTypeService: EquipTypesService,
  ) {
    super({
      code: new CCodeControl(),
      serial: new CBooleanControl(),
      tuition: new CBooleanControl(),
      c32: new CBooleanControl(),
      rutePaper: new CBooleanControl(),
      simpleRutePaper: new CBooleanControl(),
      country: new FormControl<ICountry>({} as ICountry, {
        nonNullable: true,
        validators: [Validators.required, AiValidators.isObjectValidator],
      }),
      brand: new FormControl<IBrand>({} as IBrand, {
        nonNullable: true,
        validators: [Validators.required, AiValidators.isObjectValidator],
      }),
      equipmentType: new FormControl<IEquipTypes>({} as IEquipTypes, {
        nonNullable: true,
        validators: [Validators.required, AiValidators.isObjectValidator],
      }),
      machineryType: new FormControl<IMachineryType>({} as IMachineryType, {
        nonNullable: true,
        validators: [Validators.required, AiValidators.isObjectValidator],
      }),
      model: new FormControl<IGestModels>({} as IGestModels, {
        nonNullable: true,
        validators: [Validators.required, AiValidators.isObjectValidator],
      }),
    });
    this.loadCountry();
    this.loadBrand();
    this.loadModel();
    this.loadMachineyType();
    this.loadEquipmentType();
  }

  get classifierDataForm(): ClassifierCreateDto {
    return new ClassifierCreateDto(this.value);
  }

  fillData(data: IClasEq): void {
    this.patchValue(data);
  }

  loadCountry() {
    this.countryDataSource = {
      load: (options: IPaginateDTO) => {
        return this.countryService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadBrand() {
    this.brandDataSource = {
      load: (options: IPaginateDTO) => {
        return this.brandService.findAllPagination(
          options.skip,
          100,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadModel() {
    this.modelDataSource = {
      load: (options: IPaginateDTO) => {
        return this.modelService.findAllPagination(
          options.skip,
          100,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  public loadModelsByBrand() {
    this.modelDataSource = {
      load: (options: IPaginateDTO) => {
        return this.modelService.findAllByBrandId(
          options,
          this.controls['brand'].value.id,
        );
      },
    };
  }

  loadMachineyType() {
    this.machineryTypeDataSource = {
      load: (options: IPaginateDTO) => {
        return this.machineryTypeService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadEquipmentType() {
    this.equipmentTypeDataSource = {
      load: (options: IPaginateDTO) => {
        return this.equipmentTypeService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  hasErrorByControl(
    field: keyof ICreateFormClasEq,
    errorName: string,
  ): boolean {
    return this.controls[field].hasError(errorName);
  }

  showExprE(equipmentType: IEquipTypes): string {
    if (!equipmentType) return '';
    return `${equipmentType?.name}`;
  }

  showExprC(country: ICountry): string {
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
}
