import { Component, Inject, OnInit } from '@angular/core';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { TitleComponent } from '@shared/components/title/title.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatInputModule } from '@angular/material/input';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ICreateFormInvEq } from '@shared/interfaces/create-form- inv-eq';
import { InvEqService } from '../../inv-eq.service';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { IEngineData } from '@feature/components/inventary-equipment/interface/engine-data.interface';
import { PeopleService } from '@feature/components/people/people.service';
import { ICreateFormTechUnsubscrbe } from '@shared/interfaces/create-from-tech-unsubscribe';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import { Observable } from 'rxjs/internal/Observable';
import { IPaginateOutDTO } from '@shared/components/data-grid/component/interface';
import { MatSelectModule } from '@angular/material/select';
import { RequestsForTechnicalDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { UnsubscribeComponent } from '@feature/components/inv-eq/unsubscribe/unsubscribe.component';
import { RequestForDowngradeStatesService } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.service';

@Component({
  selector: 'ai-inv-eq-dbaja-tecnica',
  templateUrl: './unsubscribe-tecn.component.html',
  styleUrls: ['./_unsubscribe-tecn-theme.scss'],
  standalone: true,
  providers: [
    InvEqService,
    PeopleService,
    InventaryEquipmentService,
    RequestsForTechnicalDowngradesService,
    RequestForDowngradeStatesService,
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
    MatDatepickerModule,
    MatSelectModule,
    MatNativeDateModule,
  ],
})
export class UnsubscribeTecnComponent implements OnInit {
  //System-Date
  currentDate: Date;
  formatedCurrentDate: string;

  //Downgrade ID
  createdTDID: string = '';

  //Form
  bajaForm!: FormGroup;
  formC1 = '5';
  formC2 = '11';
  formC3 = '5';
  formC4 = '0';
  formC5 = '0';
  formC6 = '0';
  // formC = '';
  // formValue = 0;
  selectedOption!: string;

  techStates: { key: string; value: string }[] = [
    { key: 'cabina', value: '' },
    { key: 'careta', value: '' },
    { key: 'guardafango', value: '' },
    { key: 'faroles', value: '' },
    { key: 'parabrisas', value: '' },
    { key: 'puertas', value: '' },
    { key: 'cristales', value: '' },
    { key: 'asientos', value: '' },
    { key: 'volantes de direccion', value: '' },
    { key: 'palanca o pedales', value: '' },
    { key: 'instrumentos de control', value: '' },
    { key: 'defensa', value: '' },
    { key: 'motor princ', value: '' },
    { key: 'motor aux', value: '' },
    { key: 'radiador', value: '' },
    { key: 'bomba de agua', value: '' },
    { key: 'carburador', value: '' },
    { key: 'bomba de gasolina', value: '' },
    { key: 'bomba de inyeccion', value: '' },
    { key: 'inyectores', value: '' },
    { key: 'tanque comb', value: '' },
    { key: 'purificador de aire', value: '' },
    { key: 'motor de arranque', value: '' },
    { key: 'distr encendido', value: '' },
    { key: 'puente trasero', value: '' },
    { key: 'neumaticos de uso', value: '' },
    { key: 'llantas', value: '' },
    { key: 'esteras', value: '' },
    { key: 'rueda guia', value: '' },
    { key: 'rodillos sup', value: '' },
    { key: 'sprock', value: '' },
    { key: 'embrague', value: '' },
    { key: 'reductores finales', value: '' },
    { key: 'bomba hidraulica', value: '' },
    { key: 'motor hidraulico', value: '' },
    { key: 'distr hidraulico', value: '' },
    { key: 'cilindros hidraulicos', value: '' },
    { key: 'motor hidraulico', value: '' },
    { key: 'winches', value: '' },
    { key: 'compresor', value: '' },
    { key: 'motores elect', value: '' },
    { key: 'generador elect', value: '' },
    { key: 'aditamentos de trabajo', value: '' },
    { key: 'otros', value: '' },
    { key: 'bobina de incendios', value: '' },
  ];

  //Data
  equipmentCode: string = '';
  equipmentType: string = '';
  equipmentCountry: string = '';
  equipmentLocation: string = '';
  equipmentInventary: string = '';
  equipmentSNumber: string = '';
  equipmentFundamental: number = 0;
  equipmentBrand: string = '';
  equipmentModel: string = '';
  equipmentManofacturedYear: string = '';
  equipmentStartUp: string = '';
  equipmentInitialValue: string = '';
  equipmentCurrentValue: string = '';
  equipmentTechnicalState: string = '';
  equipmentTuition: string = '';
  lastEquipmentEngine!: IEngineData;
  equipmentEngineBrand: string = '';
  equipmentEnginePower: number = 0;
  equipmentEngineSerial: string = '';
  equipmentLegalPerson: string = '';
  equipmentLegalPersonCode: string = '';

  //PersonPosition
  people!: Observable<IPaginateOutDTO<IPeople>>;
  peopleList: IPeople[] = [];
  selectedPosition1: string = '';
  selectedPosition2: string = '';

  personName1: string = '';
  personName2: string = '';
  personPosition1: string = '';
  personPosition2: string = '';

  //RequestForDowngradeState
  stateID: string = '';

  constructor(
    private peopleService: PeopleService,
    private requestForDowngradeStatesService: RequestForDowngradeStatesService,
    private techDowngradeService: RequestsForTechnicalDowngradesService,
    private snackBarService: SnackBarService,
    public dialogRef: MatDialogRef<ICreateFormInvEq>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    public dialog: MatDialog,
  ) {
    //Date and format
    this.currentDate = new Date();
    this.formatedCurrentDate = this.currentDate
      .toLocaleDateString('es-ES', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
      .replace(/\//g, '-');

    //Form
    this.bajaForm = new FormGroup<ICreateFormTechUnsubscrbe>({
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
    this.loadState('Solicitada Empresa');
    this.ts();
  }

  chargeData() {
    console.log(this.data.obj);
    this.equipmentCode = this.data.obj.classifier.code; //Classifier code
    this.equipmentType = this.data.obj.classifier.equipmentType.name; //EquipmentType
    this.equipmentCountry = this.data.obj.classifier.country.name; //Country
    this.equipmentLocation = this.data.obj.province.name; //Location
    this.equipmentInventary = this.data.obj.noInventary; //NoInventary
    this.equipmentFundamental = this.data.obj.fundamental; //Fundamental
    this.equipmentSNumber = this.data.obj.sNumber || 'No tiene'; //Serial Number
    this.equipmentBrand = this.data.obj.classifier.brand.name; //Marca
    this.equipmentModel = this.data.obj.classifier.model.name; //Model
    this.equipmentManofacturedYear = this.data.obj.manofactureYear; //ManofacturedYear
    this.equipmentStartUp = this.data.obj.startUp; //StartUp
    this.equipmentInitialValue = this.data.obj.initialValue; //InitialValue
    this.equipmentCurrentValue = this.data.obj.price; //Actual Price
    this.equipmentTuition = this.data.obj.tuition || 'No tiene'; //Tuition
    this.equipmentTechnicalState = this.data.obj.technicalState.name;
    this.equipmentLegalPerson = this.data.obj.legalPerson.name; //LegalPerson
    this.equipmentLegalPersonCode = this.data.obj.legalPerson.registryCode; //LegalPersonCode
    this.lastEquipmentEngine = this.data.obj.equipmentEngine.at(
      this.data.obj.equipmentEngine.lenght - 1,
    );

    if (this.lastEquipmentEngine != null) {
      this.equipmentEngineBrand = this.lastEquipmentEngine.brandModel; //Equipement Engine Brand
      this.equipmentEnginePower = this.lastEquipmentEngine.power; //Equipement Engine Power
      this.equipmentEngineSerial = this.lastEquipmentEngine.serialNumber; //Equipement Engine Serial
    }

    //People Data
    this.peopleService.findAllPagination().subscribe((paginateOutDTO) => {
      this.peopleList = paginateOutDTO.items;
    });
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

  // saveTechState() {
  //   // //Cabina o caseta
  //   // switch (this.formC1) {
  //   //   case '1':
  //   //     this.techStates.push({ key: 'cabina', value: 'roto' });
  //   //     break;
  //   //
  //   //   case '2':
  //   //     this.techStates.push({ key: 'cabina', value: 'falta' });
  //   //     break;
  //   //
  //   //   case '3':
  //   //     this.techStates.push({ key: 'cabina', value: 'incomp' });
  //   //     break;
  //   //
  //   //   case '4':
  //   //     this.techStates.push({ key: 'cabina', value: 'emp' });
  //   //     break;
  //   //   case '5':
  //   //     this.techStates.push({ key: 'cabina', value: 'no' });
  //   //     break;
  //   //
  //   //   case '6':
  //   //     this.techStates.push({ key: 'cabina', value: 'bueno' });
  //   //     break;
  //   // }
  //   //
  //   // //Careta
  //   // switch (this.formC2) {
  //   //   case '1':
  //   //     this.techStates.push({ key: 'careta', value: 'roto' });
  //   //     break;
  //   //
  //   //   case '2':
  //   //     this.techStates.push({ key: 'careta', value: 'falta' });
  //   //     break;
  //   //
  //   //   case '3':
  //   //     this.techStates.push({ key: 'careta', value: 'incomp' });
  //   //     break;
  //   //
  //   //   case '4':
  //   //     this.techStates.push({ key: 'careta', value: 'emp' });
  //   //     break;
  //   //   case '5':
  //   //     this.techStates.push({ key: 'careta', value: 'no' });
  //   //     break;
  //   //
  //   //   case '6':
  //   //     this.techStates.push({ key: 'careta', value: 'bueno' });
  //   //     break;
  //   // }
  //   //
  //   // //Guardafangos
  //   // switch (this.formC3) {
  //   //   case '1':
  //   //     this.techStates.push({ key: 'guardafangos', value: 'roto' });
  //   //     break;
  //   //
  //   //   case '2':
  //   //     this.techStates.push({ key: 'guardafangos', value: 'falta' });
  //   //     break;
  //   //
  //   //   case '3':
  //   //     this.techStates.push({ key: 'guardafangos', value: 'incomp' });
  //   //     break;
  //   //
  //   //   case '4':
  //   //     this.techStates.push({ key: 'guardafangos', value: 'emp' });
  //   //     break;
  //   //   case '5':
  //   //     this.techStates.push({ key: 'guardafangos', value: 'no' });
  //   //     break;
  //   //
  //   //   case '6':
  //   //     this.techStates.push({ key: 'guardafangos', value: 'bueno' });
  //   //     break;
  //   // }
  //   //
  //   // //Faroles
  //   // switch (this.formC4) {
  //   //   case '1':
  //   //     this.techStates.push({ key: 'faroles', value: 'roto' });
  //   //     break;
  //   //
  //   //   case '2':
  //   //     this.techStates.push({ key: 'faroles', value: 'falta' });
  //   //     break;
  //   //
  //   //   case '3':
  //   //     this.techStates.push({ key: 'faroles', value: 'incomp' });
  //   //     break;
  //   //
  //   //   case '4':
  //   //     this.techStates.push({ key: 'faroles', value: 'emp' });
  //   //     break;
  //   //   case '5':
  //   //     this.techStates.push({ key: 'faroles', value: 'no' });
  //   //     break;
  //   //
  //   //   case '6':
  //   //     this.techStates.push({ key: 'faroles', value: 'bueno' });
  //   //     break;
  //   // }
  //   //
  //   // //Parabrisas
  //   // switch (this.formC4) {
  //   //   case '1':
  //   //     this.techStates.push({ key: 'parabrisas', value: 'roto' });
  //   //     break;
  //   //
  //   //   case '2':
  //   //     this.techStates.push({ key: 'parabrisas', value: 'falta' });
  //   //     break;
  //   //
  //   //   case '3':
  //   //     this.techStates.push({ key: 'parabrisas', value: 'incomp' });
  //   //     break;
  //   //
  //   //   case '4':
  //   //     this.techStates.push({ key: 'parabrisas', value: 'emp' });
  //   //     break;
  //   //   case '5':
  //   //     this.techStates.push({ key: 'parabrisas', value: 'no' });
  //   //     break;
  //   //
  //   //   case '6':
  //   //     this.techStates.push({ key: 'parabrisas', value: 'bueno' });
  //   //     break;
  //   // }
  //   //   for (let i = 0; i <= 5; i++) {
  //   //     this.formC = `formC${i + 1}`;
  //   //     this.formValue = i + 1;
  //   //     switch (`this.${this.formC}`) {
  //   //       case 1:
  //   //         console.log('this.formC', this.formC);
  //   //         console.log('antes: ', this.techStates[i]);
  //   //         this.techStates[i].value = this.techStates[i].value.replace(
  //   //           '',
  //   //           'roto',
  //   //         );
  //   //         console.log('despues: ', this.techStates[i]);
  //   //
  //   //         break;
  //   //
  //   //       case 2:
  //   //         console.log('this.formC', this.formC);
  //   //         console.log('antes: ', this.techStates[i]);
  //   //         this.techStates[i].value = this.techStates[i].value.replace(
  //   //           '',
  //   //           'falta',
  //   //         );
  //   //         console.log('despues: ', this.techStates[i]);
  //   //         break;
  //   //
  //   //       case 3:
  //   //         console.log('this.formC', this.formC);
  //   //         console.log('antes: ', this.techStates[i]);
  //   //         this.techStates[i].value = this.techStates[i].value.replace(
  //   //           '',
  //   //           'incomp',
  //   //         );
  //   //         console.log('despues: ', this.techStates[i]);
  //   //         break;
  //   //
  //   //       case 4:
  //   //         console.log('this.formC', this.formC);
  //   //         console.log('antes: ', this.techStates[i]);
  //   //         this.techStates[i].value = this.techStates[i].value.replace(
  //   //           '',
  //   //           'emp',
  //   //         );
  //   //         console.log('despues: ', this.techStates[i]);
  //   //         break;
  //   //
  //   //       case 5:
  //   //         console.log('this.formC', this.formC);
  //   //         console.log('antes: ', this.techStates[i]);
  //   //         this.techStates[i].value = this.techStates[i].value.replace('', 'no');
  //   //         console.log('despues: ', this.techStates[i]);
  //   //         break;
  //   //
  //   //       case 6:
  //   //         console.log('this.formC', this.formC);
  //   //         console.log('antes: ', this.techStates[i]);
  //   //         this.techStates[i].value = this.techStates[i].value.replace(
  //   //           '',
  //   //           'bueno',
  //   //         );
  //   //         console.log('despues: ', this.techStates[i]);
  //   //         break;
  //   //     }
  //   //   }
  // }

  cancel(): void {
    this.dialogRef.close(false);
  }

  loadState(name: string): void {
    this.requestForDowngradeStatesService.findByName(name).subscribe({
      next: (response) => {
        if (response && response.id) {
          this.stateID = response.id;
        } else {
          console.error('Response structure is not as expected:', response);
        }
      },
      error: (error) => {
        console.error('Estado no encontrado', error);
      },
    });
  }

  ts() {
    this.techStates.forEach((caso) => {
      caso.value = this.selectedOption;
    });
    console.log(this.techStates);
  }

  accept(): void {
    this.techDowngradeService
      .createRequestForTechnicalDowngrade({
        inventaryNumber: this.data.obj.noInventary.toString(),
        legalPersonCode: this.data.obj.legalPerson.registryCode,
        legalPersonName: this.data.obj.legalPerson.name,
        province: this.data.obj.province.name,
        requestDate: this.formatedCurrentDate,
        state: this.stateID,
        equipment: this.data.obj.id,
      })
      .subscribe({
        next: (res) => {
          // this.createdTDID = res.data.id;
          console.log('Res: ', res);
          console.log('Res.data: ', res.data);

          this.snackBarService.openSnackBar(
            GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_SUCCESSFUL,
          );
          this.dialogRef.close(false);
        },
        error: () => {
          this.snackBarService.openSnackBar(
            GlobalFormInputsMessage.TECHNICAL_DOWNGRADE_ERROR,
            'error',
          );
        },
      });

    // this.invEqService.edit({
    //
    // });

    // this.invEqService.edit()
    this.dialogRef.close(false);
  }

  save(): void {
    // if(this.data.obj.unsubscribeTech)
    this.dialogRef.close(false);
  }
}
