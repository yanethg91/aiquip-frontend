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
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { RequestsForTransfersDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { LegalPersonService } from '@shared/services/legalPerson.service';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { MatSelectModule } from '@angular/material/select';
import { IProvince } from '@shared/interfaces/province.interface';
import { ProvinceService } from '@shared/services/province.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { IResponseRequestsForTransfersDowngrades } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfers-downgrades.interface';
import { RequestForDowngradeStatesService } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.service';
import { TransferDowngradeTypesService } from '@feature/components/transfer-downgrade-types/transfer-downgrade-types.service';
import { ICreateFormUnsubscrbeForTransfer } from '@shared/interfaces/create-unsubscrite-for-transfer';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
<<<<<<< Updated upstream
import { UnsubscribeComponent } from '../unsubscribe.component';
=======
import { ILegalPersonParentOrganism } from '@feature/components/transfer-downgrade-types/interfaces/transfer-downgrade-types.interface';
>>>>>>> Stashed changes

@Component({
  selector: 'ai-inv-eq-dbaja-empresa-externa',
  templateUrl: './unsubscribe-tranfer-external-company.component.html',
  styleUrls: ['./unsubscribe-tranfer-external-company.component.scss'],
  standalone: true,
  providers: [
    LegalPersonService,
    ProvinceService,
    RequestsForTransfersDowngradesService,
    RequestForDowngradeStatesService,
    TransferDowngradeTypesService,
    InventaryEquipmentService,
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
    AiDirectiveModule,
  ],
})
export class UnsubscribeTranferExternalCompanyComponent implements OnInit {
  //Aprov
  selectAprov?: string;
  aprov: string[] = ['APROBADA', 'DENEGADA'];

  //System-Date
  currentDate: Date;
  formatedCurrentDate: string;
  equipmentID: string = this.data.obj.id;

  //Downgrade ID
  createdTDID: string = '';

  //Form
  bajaForm!: FormGroup;

  //TechState
  tsG: string = '';
  tsR: string = '';
  tsB: string = '';

  //LegalPeople
  legalPeopleList: ILegalPerson[] = [];
  receivingLegalPersonId: string = '';
  selectedLegalPerson: string = '';
  selectedLegalPersonCode: string = '';

  //Provinces
  provincesList: IProvince[] = [];

  //Issuer data
  legalPerson: string = '';
  legalPersonCode: string = '';
  organism: string = '';
  province: string = '';

  //Equipment Data
  equipment = this.data.obj;
  equipmentType: string = '';
  brand: string = '';
  model: string = '';
  noInventary: string = '';
  tuition: string = '';
  sNumber: string = '';
  manofacturedYear: string = '';
  other: string = '';
  techState: string = '';

  //Data Entered
  requestNumber: string = '';
  requestDate: string = '';
  saleValue: number = 0;
  replacement: number = 0;
  capRepair: number = 0;
  applicantDirectorRol: string = '';
  applicantContRol: string = '';
  interestedDirectorRol: string = '';
  interestedContRol: string = '';
  reason: string = '';
  provinceSelected: string = '';

<<<<<<< Updated upstream
=======
  //RequestForDowngradeState
  stateID: string = '';

  //TypeOfTransfer
  typeID: string = '';

>>>>>>> Stashed changes
  //Msgs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private legalPersonService: LegalPersonService,
    private provincesService: ProvinceService,
    private snackBarService: SnackBarService,
    private equipmenteService: InventaryEquipmentService,
    private transferDowngradeService: RequestsForTransfersDowngradesService,
<<<<<<< Updated upstream
=======
    private requestForDowngradeStatesService: RequestForDowngradeStatesService,
>>>>>>> Stashed changes
    private transferDowngradeTypesService: TransferDowngradeTypesService,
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
    this.bajaForm = new FormGroup<ICreateFormUnsubscrbeForTransfer>({
      saleValue: new FormControl('', {
        validators: [Validators.required],
      }),
      replacement: new FormControl('', {
        validators: [Validators.required],
      }),
      capRepair: new FormControl('', {
        validators: [Validators.required],
      }),
      applicantDirectorRol: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      applicantContRol: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      legalPerson: new FormControl('', {
        validators: [Validators.required],
      }),
      province: new FormControl('', {
        validators: [Validators.required],
      }),
      interestedDirectorRol: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      interestedContRol: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      reason: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
    });
  }

  ngOnInit(): void {
    this.chargeData();
<<<<<<< Updated upstream
=======
    //this.loadState('Solicitada Empresa');
    this.loadtype('Traslado a empresa externa');
>>>>>>> Stashed changes
  }

  chargeData() {
    //Issuer data
    this.legalPerson = this.data.obj.legalPerson.name;
    this.legalPersonCode = this.data.obj.legalPerson.registryCode;
    this.province = this.data.obj.province.name;

    this.requestNumber =
      this.formatedCurrentDate.replace(/-/g, '') +
      this.data.obj.noInventary.toString();
    this.requestDate = this.formatedCurrentDate;

    //Equipment Data
    this.equipmentType = this.data.obj.classifier.equipmentType.name;
    this.brand = this.data.obj.classifier.brand.name;
    this.model = this.data.obj.classifier.model.name;
    this.noInventary = this.data.obj.noInventary;
    this.tuition = this.data.obj.tuition || 'No tiene';
    this.sNumber = this.data.obj.sNumber;
    this.manofacturedYear = this.data.obj.manofactureYear;
    this.techState = this.data.obj.technicalState.name;
    switch (this.techState) {
      case 'Bueno':
        this.tsG = 'X';
        break;

      case 'Regular':
        this.tsR = 'X';
        break;

      case 'Malo':
        this.tsB = 'X';
        break;
    }

    //LegalPeople Data
    this.legalPersonService.findAllPagination().subscribe((paginateOutDTO) => {
      this.legalPeopleList = paginateOutDTO.items;
    });

    //Provinces Data
    this.provincesService.findAllPagination().subscribe((paginateOutDTO) => {
      this.provincesList = paginateOutDTO.items;
    });
  }

  onLegalPersonSelected(legalPerson: ILegalPerson) {
    this.receivingLegalPersonId = legalPerson.id;
    this.selectedLegalPerson = legalPerson.name;
    this.selectedLegalPersonCode = legalPerson.registryCode;
  }

  onProvinceSelected(province: IProvince) {
    this.provinceSelected = province.id;
  }

<<<<<<< Updated upstream
=======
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

  loadtype(name: string): void {
    this.transferDowngradeTypesService.findByName(name).subscribe({
      next: (response) => {
        if (response && response.id) {
          this.typeID = response.id;
          this.stateID = response.id;
        } else {
          console.error('Response structure is not as expected:', response);
        }
      },
      error: (error) => {
        console.error('Tipo no encontrado', error);
      },
    });
  }

>>>>>>> Stashed changes
  async accept(): Promise<void> {
    // Obtiene el ID de la persona jurídica que emite la solicitud
    const incomingLegalPersonId: string = this.data.obj?.legalPerson.id;

    // Busca el organismo padre de la persona jurídica
    const response = await this.transferDowngradeTypesService
      .findLegalPersonParentById(incomingLegalPersonId)
      .toPromise();

    let idLegalPersonParent: string = '';
    if (response && response?.id) {
      idLegalPersonParent = response?.id;
    } else {
      throw new Error('Error al recuperar el organismo padre...');
    }

    // Verifica si el organismo padre es un hijo directo
    const responseIsDirectChild = await this.transferDowngradeTypesService
      .checkDirectChildNacionById(idLegalPersonParent)
      .toPromise();

    // Obtiene el estado del flujo de trabajo según la jerarquía del organismo
    const responseWorkflowStatus = responseIsDirectChild
      ? await this.transferDowngradeTypesService
          .findOneWorkFlowByTypeId(10)
          .toPromise()
      : await this.transferDowngradeTypesService
          .findOneWorkFlowByTypeId(9)
          .toPromise();

    // Obtiene el tipo de baja
    //Translado a empresa externa- 2
    const downgradeTypeId = await this.transferDowngradeTypesService
      .findOneTechLowTypeByTypeId(2)
      .toPromise();

    // Extrae valores del formulario y los convierte a número
    const saleValueValue: string = this.bajaForm.controls['saleValue']
      .value as string;
    const replacementValue: string = this.bajaForm.controls['replacement']
      .value as string;
    const capRepairValue: string = this.bajaForm.controls['capRepair']
      .value as string;

    // Crea la solicitud de transferencia de baja con los datos recopilados
    this.transferDowngradeService
      .createRequestForTransferDowngrade({
        requestNumber: this.requestNumber,
        requestDate: this.requestDate,
        saleValue: parseFloat(saleValueValue),
        replacement: parseFloat(replacementValue),
        capRepair: parseFloat(capRepairValue),
        applicantDirectorRol:
          this.bajaForm.controls['applicantDirectorRol'].value,
        applicantContRol: this.bajaForm.controls['applicantContRol'].value,
        interestedDirectorRol:
          this.bajaForm.controls['interestedDirectorRol'].value,
        interestedContRol: this.bajaForm.controls['interestedContRol'].value,
        reason: this.bajaForm.controls['reason'].value,
        issuingLegalPerson: this.data.obj.legalPerson.id,
        receivingLegalPerson: this.receivingLegalPersonId,
        province: this.provinceSelected,
        state: responseWorkflowStatus?.id,
<<<<<<< Updated upstream
        downgradeType: downgradeTypeId?.id,
=======
        downgradeType: this.stateID,
>>>>>>> Stashed changes
        equipment: this.data.obj.id,
      })
      .subscribe({
        //Manejo de errores
        next: () => {
          this.snackBarService.openSnackBar(
            GlobalFormInputsMessage.TRANSFER_DOWNGRADE_SUCCESSFUL,
          );
          this.dialogRef.close(false);
        },
        error: () => {
          this.snackBarService.openSnackBar(
            GlobalFormInputsMessage.TRANSFER_DOWNGRADE_ERROR,
            'error',
          );
        },
      });

    // Cierra el diálogo independientemente del resultado
    this.dialogRef.close(false);
  }

  cancel(): void {
    this.dialogRef.close(false);

    this.dialog
      .open(UnsubscribeComponent, {
        disableClose: true,
        width: '800px',
      })
      .afterClosed()
      .subscribe();
  }
}
