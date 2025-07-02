/* eslint-disable max-len */
import { Component, Inject, OnInit } from '@angular/core';
import {
  APPROVAL_OF_TECHNICAL_DOWNGRADE_IMPORTS,
  APPROVAL_OF_TECHNICAL_DOWNGRADE_PROVIDERS,
} from './approval-of-technical-downgrade.dependencies';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  MatDialogRef,
  MatDialog,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { PeopleService } from '@feature/components/people/people.service';
import { ICreateFormApprovalOfTechnicalDowngrade } from '@shared/interfaces/create-form-approval-of-technical-downgrade.interface';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateOutDTO,
  IPaginateDTO,
} from '@shared/components/data-grid/component/interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { ITechRequestResumen } from './interfaces/approval-of-technical-downgrade.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { IEquipment } from '@feature/components/equipment/interface/equipment.interface';
import { IProvince } from '@shared/interfaces/province.interface';

@Component({
  selector: 'ai-approval-of-technical-downgrade',
  templateUrl: './approval-of-technical-downgrade.component.html',
  styleUrl: './approval-of-technical-downgrade.component.scss',
  standalone: true,
  imports: [APPROVAL_OF_TECHNICAL_DOWNGRADE_IMPORTS],
  providers: [APPROVAL_OF_TECHNICAL_DOWNGRADE_PROVIDERS],
})
export class ApprovalOfTechnicalDowngradeComponent implements OnInit {
  //Form
  approvalOfTechDownGForm!: FormGroup;

  //Obj
  request: ITechRequestResumen = this.data[0];
  equipment: IEquipment = this.data[0].equipment;
  legalPerson: ILegalPerson = this.data[0].equipment.legalPerson;
  province: IProvince = this.data[0].equipment.province;

  //PersonPosition AutoComplete-DataSource
  personPositionDataSource: IDatasourceAC<IPaginateOutDTO<IPeople>> | undefined;

  personPositionFields = ['personPosition.name'];
  personPositionCurrentValue = '';

  //Msgs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  //ChargaData
  legalPersonName!: string; //Nombre de la Entidad Solicitante
  legalPersonCode!: string; //Código de la Entidad Solicitante
  equipmentProvince!: string; //Provincia del equipo
  requestDate!: string; //Fecha de registro de la solicitud
  equipmentDirector!: string; //Nombre del director de equipos
  equipmentType!: string; //Tipo de equipo
  equipmentTechState!: string; //Estado técnico del equipo
  bookValue!: string; //Seg Libro
  accumulatedDepreciation!: string; //Depreciacion
  repair!: string; //Reparacion
  residualValue!: string; //Residual

  //Constructor
  constructor(
    public dialogRef: MatDialogRef<ICreateFormApprovalOfTechnicalDowngrade>,
    public dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA)
    public data: any,
    private personPositionService: PeopleService,
    private snackBarService: SnackBarService,
  ) {
    this.approvalOfTechDownGForm =
      new FormGroup<ICreateFormApprovalOfTechnicalDowngrade>({
        reviewedBy: new FormControl('', {
          validators: [Validators.required],
        }),
        backedBy: new FormControl('', {
          validators: [Validators.required],
        }),
        approvedBy: new FormControl('', {
          validators: [Validators.required],
        }),
      });
  }

  ngOnInit() {
    console.log(this.data);

    this.legalPersonName = this.legalPerson.name;
    this.legalPersonCode = this.legalPerson.registryCode;
    this.equipmentProvince = this.province.name;
    this.equipmentDirector = this.request.equipmentDirector;
    this.requestDate = this.request.requestDate;

    this.loadPersonPosition();
  }

  //Inicio del AutoComplete de las personas y cargos
  loadPersonPosition() {
    this.personPositionDataSource = {
      load: (options: IPaginateDTO) => {
        return this.personPositionService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  personPositionShowExpression(personPosition: IPeople): string {
    if (!personPosition) return '';
    return `${personPosition?.name}`;
  }
  //Fin del AutoComplete de las personas y cargos

  //Funciones onChange
  // onPersonPositionAutoSelected1(selectedObj: any) {
  //   this.deliverPersonName = selectedObj.name;
  //   this.deliverPersonPosition = selectedObj.position;
  // }

  // onPersonPositionAutoSelected2(selectedObj: any) {
  //   this.receivePersonName = selectedObj.name;
  //   this.receivePersonPosition = selectedObj.position;
  // }

  // onPersonPositionAutoSelected3(selectedObj: any) {
  //   this.backedByName = selectedObj.name;
  // }

  //Cancel
  cancel(): void {
    this.dialogRef.close(false);
  }
}
