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
// eslint-disable-next-line max-len
import { RequestsForTransfersDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.service';
import { LegalPersonService } from '@shared/services/legalPerson.service';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { MatSelectModule } from '@angular/material/select';
import { ProvinceService } from '@shared/services/province.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
// eslint-disable-next-line max-len
import { RequestForDowngradeStatesService } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.service';
// eslint-disable-next-line max-len
import { TransferDowngradeTypesService } from '@feature/components/transfer-downgrade-types/transfer-downgrade-types.service';
import { ICreateFormUnsubscrbeForTransfer } from '@shared/interfaces/create-unsubscrite-for-transfer';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { UnsubscribeComponent } from '../unsubscribe.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { StructureService } from '@shared/services/structure.service';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';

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
    AutoCompleteModule,
    MatAutocompleteModule,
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

  //Form
  bajaForm!: FormGroup;

  //TechState
  tsG: string = '';
  tsR: string = '';
  tsB: string = '';

  //LegalPeople
  receivingLegalPersonId: string = '';
  selectedLegalPersonName: string = '';
  selectedLegalPersonCode: string = '';
  selectedLegalPersonProvinceId: string = '';
  selectedLegalPersonProvinceName: string = '';

  //Issuer data
  legalPerson: string = '';
  legalPersonCode: string = '';
  organizationIdByLegalPerson: string | null = '';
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

  //RequestForDowngradeState
  stateID: string = '';

  //TypeOfTransfer
  typeID: string = '';

  //Msgs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  //LegalPerson AutoComplete-DataSource
  legalPersonDataSource:
    | IDatasourceAC<IPaginateOutDTO<ILegalPerson>>
    | undefined;

  legalPersonFields = ['legalPerson.name'];
  legalPersonCurrentValue = '';

  constructor(
    private legalPersonService: LegalPersonService,
    private snackBarService: SnackBarService,
    private transferDowngradeService: RequestsForTransfersDowngradesService,
    private requestForDowngradeStatesService: RequestForDowngradeStatesService,
    private transferDowngradeTypesService: TransferDowngradeTypesService,
    private structureService: StructureService,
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
      saleValue: new FormControl('', { validators: [Validators.required] }),
      replacement: new FormControl('', { validators: [Validators.required] }),
      capRepair: new FormControl('', { validators: [Validators.required] }),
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
      legalPerson: new FormControl<ILegalPerson | undefined>(undefined, {
        nonNullable: true,
        validators: [
          Validators.required,
          AiValidators.isObjectValidator,
          AiValidators.isAutoCompleteRequired,
        ],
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
    this.loadLegalPerson();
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
  }

  //Inicio del AutoComplete de las entidades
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

  legalPersonShowExpression(legalPerson: ILegalPerson): string {
    if (!legalPerson) return '';
    return `${legalPerson?.name}`;
  }
  //Fin del AutoComplete de las entidades

  //Funcion onChange
  onLegalPersonAutoSelected(selectedObj: any) {
    this.receivingLegalPersonId = selectedObj.id; // ID de la persona jurídica seleccionada
    this.selectedLegalPersonName = selectedObj.name; // Nombre de la persona jurídica seleccionada
    this.selectedLegalPersonCode = selectedObj.registryCode; // Código REEUP de la persona jurídica seleccionada
    this.selectedLegalPersonProvinceId = selectedObj.municipality.province.id; // ID de la Provincia de la persona jurídica seleccionada
    this.selectedLegalPersonProvinceName =
      selectedObj.municipality.province.name; // Nombre de la Provincia de la persona jurídica seleccionada

    // Obtiene la organización asociada a la persona jurídica
    this.structureService
      .getOrganizationIdByLegalPersonId(this.receivingLegalPersonId)
      .subscribe(({ organizationIdByLegalPerson }) => {
        this.organizationIdByLegalPerson = organizationIdByLegalPerson;

        if (organizationIdByLegalPerson) {
          // Busca la persona jurídica por el ID obtenido
          this.legalPersonService
            .findOneById(organizationIdByLegalPerson)
            .subscribe((legalPersonData) => {
              // Verifica si legalPersonData es `null` antes de acceder a sus propiedades

              if (!legalPersonData) {
                this.organism = this.selectedLegalPersonName;
              } else {
                this.organism = legalPersonData.name;
              }
            });
        } else {
          // Si no hay organización asociada, usa el nombre de la persona seleccionada
          this.organism = this.selectedLegalPersonName;
        }
      });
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
        province: this.selectedLegalPersonProvinceId,
        state: responseWorkflowStatus?.id,
        downgradeType: this.stateID,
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
