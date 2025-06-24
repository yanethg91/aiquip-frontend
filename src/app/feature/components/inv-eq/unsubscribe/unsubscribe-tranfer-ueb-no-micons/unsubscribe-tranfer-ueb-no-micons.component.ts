import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
} from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CreateDialogData } from '@shared/interfaces';
import { ICreateFormInvEq } from '@shared/interfaces/create-form- inv-eq';
import { ICreateFormUnsubscrbeForTransferUEBNoMicons } from '@shared/interfaces/create-unsubscrite-for-transfer';
import { LegalPersonService } from '@shared/services/legalPerson.service';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { catchError, of } from 'rxjs';
import { DepreciationService } from '../../depreciation/depreciation.service';
import { UnsubscribeComponent } from '../unsubscribe.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { FlexModule } from '@angular/flex-layout';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { RequestsForTransfersDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.service';
import { RequestForDowngradeStatesService } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.service';
import { TransferDowngradeTypesService } from '@feature/components/transfer-downgrade-types/transfer-downgrade-types.service';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';

@Component({
  selector: 'ai-unsubscribe-tranfer-ueb-no-micons',

  templateUrl: './unsubscribe-tranfer-ueb-no-micons.component.html',
  styleUrl: './unsubscribe-tranfer-ueb-no-micons.component.scss',
  standalone: true,
  providers: [
    LegalPersonService,
    RequestsForTransfersDowngradesService,
    RequestForDowngradeStatesService,
    TransferDowngradeTypesService,
    InventaryEquipmentService,
    DepreciationService,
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
    MatNativeDateModule,
    AiDirectiveModule,
    AutoCompleteModule,
    MatAutocompleteModule,
  ],
})
export class UnsubscribeTranferUebNoMiconsComponent implements OnInit {
  //Form
  bajaForm!: FormGroup;

  //ChargedData
  eqlegalPersonName: string = ''; //Nombre de la OSDE a la que pertence la entidad del equipo
  eqlegalPersonArea: string = ''; //Nombre de la entidad del equipo
  eqlegalPersonCode: string = ''; //Código de la entidad del equipo
  eqInventaryNumber: string = ''; //Número de inventario del equipo
  eqValue: string = ''; //Valor contable del equipo
  eqDepreciation: string = ''; //Depreciacion acumulada del equipo

  //LegalPerson AutoComplete-DataSource
  legalPersonDataSource:
    | IDatasourceAC<IPaginateOutDTO<ILegalPerson>>
    | undefined;

  legalPersonFields = ['legalPerson.name'];
  legalPersonCurrentValue = '';

  //LegalPerson Selection
  legalPersonSelected!: ILegalPerson;
  legalPersonSelectedId: string = '';
  legalPersonSelectedName: string = '';

  //Msgs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private legalPersonService: LegalPersonService,
    private depreciationService: DepreciationService,
    private snackBarService: SnackBarService,
    public dialogRef: MatDialogRef<ICreateFormInvEq>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    public dialog: MatDialog,
  ) {
    //Form
    this.bajaForm = new FormGroup<ICreateFormUnsubscrbeForTransferUEBNoMicons>({
      description: new FormControl('', {
        validators: [Validators.required],
      }),
      operationDate: new FormControl('', {
        validators: [Validators.required],
      }),
      legalPerson: new FormControl<ILegalPerson | undefined>(undefined, {
        nonNullable: true,
        validators: [
          Validators.required,
          AiValidators.isObjectValidator,
          AiValidators.isAutoCompleteRequired,
        ],
      }),
      direction: new FormControl('', {
        validators: [Validators.required],
      }),
      receiverName: new FormControl('', {
        validators: [Validators.required],
      }),
      receptionDate: new FormControl('', {
        validators: [Validators.required],
      }),

      certifiesTech: new FormControl('', {
        validators: [Validators.required],
      }),
      preparedBy: new FormControl('', {
        validators: [Validators.required],
      }),
      preparedByDate: new FormControl('', {
        validators: [Validators.required],
      }),
    });
  }

  ngOnInit(): void {
    this.eqlegalPersonArea = this.data.obj.legalPerson.name;
    this.eqlegalPersonCode = this.data.obj.legalPerson.registryCode;
    this.eqInventaryNumber = this.data.obj.noInventary;

    this.depreciationService
      .findOneByEquipmentId(this.data.obj.id)
      .pipe(
        catchError((error) => {
          console.warn(
            'No se encontró depreciación, usando valores en cero:',
            error,
          );
          return of({
            bookValue: 0,
            accumulatedDepreciation: 0,
          });
        }),
      )
      .subscribe((response) => {
        this.eqValue = response.bookValue;
        this.eqDepreciation = response.accumulatedDepreciation;
      });

    this.loadLegalPerson();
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

  onLegalPersonAutoSelected(selectedObj: any) {
    this.legalPersonSelectedName = selectedObj;
    this.legalPersonSelectedId = selectedObj.id;
    this.legalPersonSelectedName = selectedObj.name;
  }

  accept(): void {
    //Todo: Hacer aquí la llamada a crear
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
      .subscribe((result: boolean) => {
        console.log(result);
      });
  }
}
