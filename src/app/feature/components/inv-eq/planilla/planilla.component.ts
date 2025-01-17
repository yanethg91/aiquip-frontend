import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FlexModule } from '@angular/flex-layout';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { BrandService } from '@feature/components/brands/brands.service';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { CountryService } from '@feature/components/clas-eq/country.service';
import { EquipTypesService } from '@feature/components/equip-types/equip-types.service';
import { GestModelsService } from '@feature/components/gest-models/gest-models.service';
import { IBatteryData } from '@feature/components/inventary-equipment/interface/battery-data.interface';
import { IEngineData } from '@feature/components/inventary-equipment/interface/engine-data.interface';
import { IWheelData } from '@feature/components/inventary-equipment/interface/wheel-data.interface';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import { PeopleService } from '@feature/components/people/people.service';
import { IPaginateOutDTO } from '@shared/components/data-grid/component/interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { CreateDialogData } from '@shared/interfaces';
import { ICreateFormPlanillaInv } from '@shared/interfaces/create-form-inv-eq-planilla';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { Observable } from 'rxjs';

//PDFMake
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { PageSize } from 'pdfmake/interfaces';



@Component({
  selector: 'ai-planilla',
  templateUrl: './planilla.component.html',
  styleUrls: ['./planilla.component.scss'],
  standalone: true,
  providers: [
    InventaryEquipmentService,
    PeopleService,
    EquipTypesService,
    CountryService,
    BrandService,
    GestModelsService,
    ClasEqService,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatRadioModule,
    MatCheckboxModule,
    MatSelectModule,
  ],
})
export class PlanillaComponent implements OnInit {
  //Form
  createForm!: FormGroup;

  //System-Date
  fechaActual: Date;
  fechaFormateada: string;

  //Equipment General Data
  equipmentType: string = '';
  equipmentTypeCode: string = '';
  country: string = '';
  countryCode: string = '';
  province: string = '';
  brand: string = '';
  brandModelCode: string = '';
  model: string = '';
  serial: string = '';
  tuition: string = '';
  manofactureYear: string = '';
  startUp: string = '';
  noInventary: string = '';
  fundamental: string = '';
  uomPF: string = '';
  original!: boolean;
  technicalState: string = '';
  currentSituation: string = '';
  initialValue: string = '';
  legalPerson: string = '';
  observations: string = '';

  //Engine Data
  lastEquipmentEngine!: IEngineData;
  equipmentEngineType: string = '';
  equipmentEngineBrandModel: string = '';
  equipmentEngineSerialNumber: string = '';
  lastEquipmentWheel!: IWheelData;
  equipmentWheelCant: string = '';
  equipmentWheelMeasure: string = '';
  equipmentBatteryCant: string = '';
  lastEquipmentBattery!: IBatteryData;
  equipmentBatteryMeasure: string = '';

  //Checkbox
  isCheckedT1 = false;
  isCheckedT2 = false;
  isCheckedT3 = false;
  isCheckedS1 = false;
  isCheckedS2 = false;
  isCheckedS3 = false;
  isOriginal = false;
  isConverted = false;
  isEquipmentEngineTypeChecked1 = false;
  isEquipmentEngineTypeChecked2 = false;
  isEquipmentEngineTypeChecked3 = false;
  isEquipmentEngineTypeChecked4 = false;
  isEquipmentEngineTypeChecked5 = false;
  isEquipmentEngineTypeChecked6 = false;

  //EquipmentEngineType
  petrol: string = '';
  diesel: string = '';
  electric: string = '';
  pneumatic: string = '';
  hydraulic: string = '';
  other: string = '';

  //PersonPosition
  people!: Observable<IPaginateOutDTO<IPeople>>;
  peopleList: IPeople[] = [];
  selectedPosition1: string = '';
  selectedPosition2: string = '';

  performersNames: string = '';
  madeBy: string = '';
  codedBy: string = '';

  personName1: string = '';
  personName2: string = '';
  personPosition1: string = '';
  personPosition2: string = '';

  //Original/Converted
  originalX: string = '';
  convertedX: string = '';

  //Technical State
  buenoX: string = '';
  regularX: string = '';
  maloX: string = '';

  //Current Situation
  prodX: string = '';
  consX: string = '';
  bajaX: string = '';

  constructor(
    private peopleService: PeopleService,
    public dialogRef: MatDialogRef<ICreateFormPlanillaInv>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    //Date and format
    this.fechaActual = new Date();
    this.fechaFormateada = this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long', // nombre del día de la semana
      day: '2-digit', // día del mes
      month: '2-digit', // nombre del mes
      year: 'numeric', // año
    });

    //Form
    this.createForm = new FormGroup<ICreateFormPlanillaInv>({
      id: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      person: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      position: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
    });
  }

  ngOnInit() {
    this.chargeData();
    this.originalValue();
    this.technicalStateValue();
    this.currentSituationValue();
    this.equipmentEngineTypeFunction();
  }

  chargeData() {
    console.log(this.data.obj);
    //Equipment General Data
    this.equipmentType = this.data.obj.classifier.equipmentType.name;
    this.equipmentTypeCode = this.data.obj.classifier.equipmentType.code;
    this.country = this.data.obj.classifier.country.name;
    this.countryCode = this.data.obj.classifier.country.code;
    this.province = this.data.obj.province.name;
    this.brand = this.data.obj.classifier.brand.name;
    this.model = this.data.obj.classifier.model.name;
    this.brandModelCode = this.data.obj.classifier.model.code;
    this.serial = this.data.obj.sNumber;
    this.manofactureYear = this.data.obj.manofactureYear;
    this.startUp = this.data.obj.startUp;
    this.tuition = this.data.obj.tuition;
    this.noInventary = this.data.obj.noInventary;
    this.fundamental = this.data.obj.fundamental;
    this.uomPF = this.data.obj.uomPF.name;
    this.original = this.data.obj.original;
    this.technicalState = this.data.obj.technicalState.name;
    this.currentSituation = this.data.obj.currentSituation.name;
    this.initialValue = this.data.obj.initialValue;
    this.legalPerson = this.data.obj.legalPerson.name;
    this.observations = this.data.obj.observation;

    //Engine Data
    this.lastEquipmentEngine = this.data.obj.equipmentEngine.at(
      this.data.obj.equipmentEngine.lenght - 1,
    );
    this.lastEquipmentWheel = this.data.obj.equipmentWheel.at(
      this.data.obj.equipmentWheel.lenght - 1,
    );
    this.lastEquipmentBattery = this.data.obj.equipmentBattery.at(
      this.data.obj.equipmentBattery.lenght - 1,
    );

    this.equipmentWheelCant = this.data.obj.equipmentWheel.length;
    this.equipmentBatteryCant = this.data.obj.equipmentBattery.length;

    if (
      this.data.obj.equipmentEngine.length !== 0 &&
      this.data.obj.equipmentWheel.length !== 0 &&
      this.data.obj.equipmentBattery.length !== 0
    ) {
      this.equipmentEngineBrandModel = this.lastEquipmentEngine.brandModel;
      this.equipmentEngineSerialNumber = this.lastEquipmentEngine.serialNumber;
      this.equipmentEngineType = this.lastEquipmentEngine.engineType.name;
      this.equipmentWheelMeasure = this.lastEquipmentWheel.measure;
      // this.equipmentBatteryMeasure = this.lastEquipmentBattery.
    }

    //People Data
    this.peopleService.findAllPagination().subscribe((paginateOutDTO) => {
      this.peopleList = paginateOutDTO.items;
    });

    if (this.data.obj.original == true) {
      this.isOriginal = true;
    } else {
      this.isConverted = true;
    }
  }

  onPersonSelected1(person: IPeople) {
    this.selectedPosition1 = person.position;
    this.personPosition1 = person.position;
    this.personName1 = person.name;
  }

  onPersonSelected2(person: IPeople) {
    this.selectedPosition2 = person.position;
    this.personPosition2 = person.position;
    this.personName2 = person.name;
  }

  originalValue() {
    if (this.isOriginal) {
      this.originalX = 'X';
    } else {
      this.convertedX = 'X';
    }
  }

  technicalStateValue() {
    if (this.technicalState == 'Bueno') {
      this.isCheckedT1 = true;
      this.buenoX = 'X';
    }
    if (this.technicalState == 'Regular') {
      this.isCheckedT2 = true;
      this.regularX = 'X';
    }
    if (this.technicalState == 'Malo') {
      this.isCheckedT3 = true;
      this.maloX = 'X';
    }
  }

  currentSituationValue() {
    if (this.currentSituation == 'Producción') {
      this.isCheckedS1 = true;
      this.prodX = 'X';
    }
    if (this.technicalState == 'Conservación') {
      this.isCheckedS2 = true;
      this.consX = 'X';
    }
    if (this.technicalState == 'Proceso de Baja') {
      this.isCheckedS3 = true;
      this.bajaX = 'X';
    }
  }

  equipmentEngineTypeFunction() {
    if (this.equipmentEngineType.toLowerCase() === 'gasolina') {
      this.isEquipmentEngineTypeChecked1 = true;
      this.petrol = 'X';
    } else if (this.equipmentEngineType.toLowerCase() === 'diesel') {
      this.isEquipmentEngineTypeChecked2 = true;
      this.diesel = 'X';
    } else if (this.equipmentEngineType.toLowerCase() === 'eléctrico') {
      this.isEquipmentEngineTypeChecked3 = true;
      this.electric = 'X';
    } else if (this.equipmentEngineType.toLowerCase() === 'neumático') {
      this.isEquipmentEngineTypeChecked4 = true;
      this.pneumatic = 'X';
    } else if (this.equipmentEngineType.toLowerCase() === 'hidraúlico') {
      this.isEquipmentEngineTypeChecked5 = true;
      this.hydraulic = 'X';
    } else if (this.equipmentEngineType.toLowerCase() !== '') {
      this.isEquipmentEngineTypeChecked6 = true;
      this.other = 'X';
    }
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  print() {
    console.log(this.performersNames);

    const docDefinition = {
      pageSize: 'A3' as PageSize,

      content: [
        {
          text: 'Planilla',
          style: 'header',
        },
        {
          table: {
            headerRows: 1,
            widths: ['*', '*', '*', '*', '*', '*', '*', '*'],
            body: [
              //GENERAL
              [
                {
                  text: 'MINISTERIO DE LA CONSTRUCCIÓN',
                  colSpan: 3,
                  alignment: 'center',
                  margin: [0, 10, 0, 10],
                  bold: true,
                },
                {},
                {},
                {
                  text: 'INVENTARIO DE EQUIPOS',
                  colSpan: 3,
                  alignment: 'center',
                  margin: [0, 10, 0, 10],
                  bold: true,
                },
                {},
                {},
                {
                  text: 'FECHA',
                  colSpan: 2,
                  alignment: 'center',
                  margin: [0, 10, 0, 10],
                  bold: true,
                },
                {},
              ],
              [
                {
                  text: 'DIRECCIÓN DE EQUIPOS',
                  colSpan: 3,
                  rowSpan: 2,
                  alignment: 'center',
                  margin: [0, 15, 0, 15],
                  bold: true,
                },
                {},
                {},
                {
                  text: 'DATOS PRIMARIOS',
                  colSpan: 3,
                  rowSpan: 2,
                  alignment: 'center',
                  margin: [0, 15, 0, 15],
                  bold: true,
                },
                {},
                {},
                {
                  text: 'D | M | A',
                  colSpan: 2,
                  alignment: 'center',
                  bold: true,
                },
                {},
              ],
              [
                {},
                {},
                {},
                {},
                {},
                {},
                {
                  text: this.fechaFormateada,
                  colSpan: 2,
                  alignment: 'center',
                  margin: [0, 5, 0, 0],
                },
                {},
              ],
              //UBICACIÓN DEL EQUIPO
              [
                {
                  text: 'UBICACIÓN DEL EQUIPO',
                  colSpan: 8,
                  alignment: 'center',
                  bold: true,
                },
              ],
              [
                {
                  text: 'UNIDAD EMPRESARIAL:',
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                { text: 'CÓDIGO:', colSpan: 4, rowSpan: 1, alignment: 'left' },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'EMPRESA: ' + this.legalPerson,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                { text: 'CÓDIGO: ', colSpan: 4, rowSpan: 1, alignment: 'left' },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'GRUPO EMPRESARIAL:',
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                { text: 'CÓDIGO:', colSpan: 4, rowSpan: 1, alignment: 'left' },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'PROVINCIA: ' + this.province,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                { text: 'CÓDIGO:', colSpan: 4, rowSpan: 1, alignment: 'left' },
                {},
                {},
                {},
              ],
              //TIPO DE ACTUALIZACIÓN
              [
                {
                  text: 'TIPO DE ACTUALIZACIÓN',
                  colSpan: 8,
                  alignment: 'center',
                  bold: true,
                },
              ],
              [
                { text: 'TOMA:', colSpan: 2, rowSpan: 1, alignment: 'left' },
                {},
                { text: 'ALTA:', colSpan: 3, rowSpan: 1, alignment: 'left' },
                {},
                {},
                { text: 'BAJA:', colSpan: 3, rowSpan: 1, alignment: 'left' },
                {},
                {},
              ],
              //EQUIPO
              [{ text: 'EQUIPO', colSpan: 8, alignment: 'center', bold: true }],
              [
                {
                  text: 'TIPO DE EQUIPO: ' + this.equipmentType,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                {
                  text: 'CÓDIGO: ' + this.equipmentTypeCode,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'PAÍS: ' + this.country,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                {
                  text: 'CÓDIGO: ' + this.countryCode,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'MARCA: ' + this.brand,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                {
                  text: 'CÓDIGO: ' + this.brandModelCode,
                  colSpan: 4,
                  rowSpan: 2,
                  alignment: 'left',
                  margin: [0, 10, 0, 10],
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'MODELO: ' + this.model,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'SERIE: ' + this.serial,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                {
                  text: 'AÑO DE FABRICACIÓN: ' + this.manofactureYear,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'AÑO DE PUESTA EN MARCHA: ' + this.startUp,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'MATRÍCULA(CHAPA) DE CIRCULACIÓN: ' + this.tuition,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'NÚMERO DE INVENTARIO: ' + this.noInventary,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'PARÁMETRO FUNDAMENTAL: ' + this.fundamental,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'ORIGINAL: ' + this.originalX,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
                {
                  text: 'CONVERTIDO: ' + this.convertedX,
                  colSpan: 4,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'ESTADO TÉCNICO: ',
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'Bueno: ' + this.buenoX,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'Regular: ' + this.regularX,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'Malo: ' + this.maloX,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
              ],
              [
                {
                  text: 'SITUACIÓN ACTUAL: ',
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'Producción: ' + this.prodX,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'Conservación: ' + this.consX,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'Proceso de Baja: ' + this.bajaX,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
              ],
              //MOTOR ACTUAL
              [
                {
                  text: 'MOTOR ACTUAL',
                  colSpan: 8,
                  alignment: 'center',
                  bold: true,
                },
              ],
              [
                {
                  text: 'GASOLINA: ' + this.petrol,
                  colSpan: 1,
                  rowSpan: 1,
                  alignment: 'left',
                },
                { text: 'DIESEL: ', colSpan: 1, rowSpan: 1, alignment: 'left' },
                {
                  text: 'ELÉCTRICO: ' + this.electric,
                  colSpan: 1,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {
                  text: 'NEUMÁTICO: ' + this.pneumatic,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'HIDRÁULICO: ' + this.hydraulic,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'OTROS: ' + this.other,
                  colSpan: 1,
                  rowSpan: 1,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'MARCA/MODELO MOTOR: ' + this.equipmentEngineBrandModel,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'No.MOTOR: ' + this.equipmentEngineSerialNumber,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'NEUMÁTICOS: ',
                  colSpan: 3,
                  rowSpan: 1,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {
                  text: 'CANTIDAD: ' + this.equipmentWheelCant,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'MEDIDAS: ' + this.equipmentWheelMeasure,
                  colSpan: 3,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
              ],
              [
                {
                  text: 'BATERÍAS: ',
                  colSpan: 3,
                  rowSpan: 1,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {
                  text: 'CANTIDAD: ' + this.equipmentBatteryCant,
                  colSpan: 2,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {
                  text: 'MEDIDAS: ' + this.equipmentBatteryMeasure,
                  colSpan: 3,
                  rowSpan: 1,
                  alignment: 'left',
                },
                {},
                {},
              ],
              //COSTOS
              [{ text: 'COSTOS', colSpan: 8, alignment: 'center', bold: true }],
              [
                {
                  text: 'VALOR INICIAL: ' + this.initialValue,
                  colSpan: 4,
                  alignment: 'left',
                },
                {},
                {},
                {},
                {
                  text: 'DEPRECIACIÓN(ACUMULADA): ',
                  colSpan: 4,
                  alignment: 'left',
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'OBSERVACIONES: ' + this.observations,
                  colSpan: 8,
                  alignment: 'left',
                },
              ],
              [
                {
                  text: 'NOMBRES DE LOS EJECUTANTES: ' + this.performersNames,
                  colSpan: 8,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
                {},
                {},
                {},
                {},
              ],
              [
                {
                  text: '',
                  colSpan: 8,
                  rowSpan: 3,
                  alignment: 'left',
                  border: [false, false, false, false],
                },
                {},
                {},
                {},
                {},
                {},
                {},
                {},
              ],
              [{}, {}, {}, {}, {}, {}, {}, {}],
              [{}, {}, {}, {}, {}, {}, {}, {}],
              [
                {
                  text: 'CONFECCIONADO POR: ' + this.madeBy,
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
                {
                  text: 'CODIFICADO Y COMPUTADO POR: ' + this.codedBy,
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'NOMBRE Y APELLIDOS: ' + this.personName1,
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
                {
                  text: 'NOMBRE Y APELLIDOS: ' + this.personName2,
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
              ],
              [
                {
                  text: 'CARGO: ' + this.personPosition1,
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
                {
                  text: 'CARGO: ' + this.personPosition2,
                  colSpan: 4,
                  alignment: 'left',
                  bold: true,
                },
                {},
                {},
                {},
              ],
              [
                { text: 'FIRMA: ', colSpan: 4, alignment: 'left', bold: true },
                {},
                {},
                {},
                { text: 'FIRMA: ', colSpan: 4, alignment: 'left', bold: true },
                {},
                {},
                {},
              ],
            ],
          },
          layout: {
            hLineWidth: function (i: number, node: any) {
              return 1;
            },
            vLineWidth: function (i: number, node: any) {
              return 1;
            },
          },
        },
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
        },
      },
    };
    pdfMake.vfs = pdfFonts.pdfMake.vfs;
    pdfMake.createPdf(docDefinition).open();
  }
}
