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
import { RequestForDowngradeStatesService } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.service';
import { LegalPersonService } from '@shared/services/legalPerson.service';
import { ProvinceService } from '@shared/services/province.service';
import { IResponseRequestsTechnicalDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';

@Component({
  selector: 'ai-inv-eq-dbaja-tecnica',
  templateUrl: './unsubscribe-tecn.component.html',
  styleUrls: ['./_unsubscribe-tecn-theme.scss'],
  standalone: true,
  providers: [
    InvEqService,
    PeopleService,
    LegalPersonService,
    ProvinceService,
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
  equipmentID: string = this.data.obj.id;

  //Downgrade ID
  createdTDID: string = '';

  //Downgrade ID
  createdTDID: string = '';

  //Form
  bajaForm!: FormGroup;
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

  //DataEntered
  description: string = '';
  techParams: string = '';
  otherBasicParams: string = '';
  attBasicParams: string = '';
  madeBy: string = '';
  approvedBy: string = '';
  repairsNumber: number = 0;
  stoppageDate: string = '';
  estimatedRepairCost: number = 0;
  techEvaluation: string = '';
  commissionConclusions: string = '';
  destination: string = '';
  commissionPresident: string = '';
  commissionPresidentDate: string = '';
  generalDirector: string = '';
  generalDirectorDate: string = '';
  economicDirector: string = '';
  economicDirectorDate: string = '';
  equipmentDirector: string = '';
  equipmentDirectorDate: string = '';
  reparationEntityDirector: string = '';
  reparationEntityDirectorDate: string = '';

  //RequestForDowngradeState
  stateID: string = '';

  constructor(
    private peopleService: PeopleService,
    private requestForDowngradeStatesService: RequestForDowngradeStatesService,
    private techDowngradeService: RequestsForTechnicalDowngradesService,
    private equipmenteService: InventaryEquipmentService,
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
      description: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.LARGE_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      techParams: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      otherBasicParams: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.LARGE_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      attBasicParams: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      madeBy: new FormControl('', {
        validators: [Validators.required],
      }),
      approvedBy: new FormControl('', {
        validators: [Validators.required],
      }),
      repairsNumber: new FormControl(0, {
        validators: [Validators.required],
      }),
      stoppageDate: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      updatedDate: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      estimatedRepairCost: new FormControl(0, {
        validators: [Validators.required],
      }),
      techEvaluation: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      economicEvaluation: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      commissionConclusions: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      destination: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      commissionPresident: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      commissionPresidentDate: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      generalDirector: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      generalDirectorDate: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      economicDirector: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      economicDirectorDate: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      equipmentDirector: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      equipmentDirectorDate: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      reparationEntityDirector: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      reparationEntityDirectorDate: new FormControl('', {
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

  accept(): void {
    this.techDowngradeService
      .createRequestForTechnicalDowngrade({
        requestDate: this.formatedCurrentDate,
        approvalDate: ' ',
        description: this.bajaForm.controls['description'].value,
        techParams: this.bajaForm.controls['techParams'].value,
        otherBasicParams: this.bajaForm.controls['otherBasicParams'].value,
        attBasicParams: this.bajaForm.controls['attBasicParams'].value,
        madeBy: this.bajaForm.controls['madeBy'].value.name,
        approvedBy: this.bajaForm.controls['approvedBy'].value.name,
        repairsNumber: this.bajaForm.controls['repairsNumber'].value,
        stoppageDate: this.bajaForm.controls['stoppageDate'].value,
        updatedDate: this.bajaForm.controls['updatedDate'].value,
        estimatedRepairCost:
          this.bajaForm.controls['estimatedRepairCost'].value,
        techEvaluation: this.bajaForm.controls['techEvaluation'].value,
        economicEvaluation: this.bajaForm.controls['economicEvaluation'].value,
        commissionConclusions:
          this.bajaForm.controls['commissionConclusions'].value,
        destination: this.bajaForm.controls['destination'].value,
        commissionPresident:
          this.bajaForm.controls['commissionPresident'].value,
        commissionPresidentDate:
          this.bajaForm.controls['commissionPresidentDate'].value,
        generalDirector: this.bajaForm.controls['generalDirector'].value,
        generalDirectorDate:
          this.bajaForm.controls['generalDirectorDate'].value,
        economicDirector: this.bajaForm.controls['economicDirector'].value,
        economicDirectorDate:
          this.bajaForm.controls['economicDirectorDate'].value,
        equipmentDirector: this.bajaForm.controls['equipmentDirector'].value,
        equipmentDirectorDate:
          this.bajaForm.controls['equipmentDirectorDate'].value,
        reparationEntityDirector:
          this.bajaForm.controls['reparationEntityDirector'].value,
        reparationEntityDirectorDate:
          this.bajaForm.controls['reparationEntityDirectorDate'].value,
        state: this.stateID,
        equipment: this.data.obj.id,
      })
      .subscribe({
        next: (res) => {
          const response = res.data as IResponseRequestsTechnicalDowngrades;
          this.createdTDID = response.createRequestForTechnicalDowngrade.id;

          //Updating the TechnicalDowngrade on Equipment Table
          this.equipmenteService
            .updateRequestTechnicalDowngrade(this.equipmentID, this.createdTDID)
            .subscribe();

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

    this.dialogRef.close(false);
  }
}
