import {
  Component,
  ElementRef,
  inject,
  Inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { ICreateWorkflowStatusTransition } from '@shared/interfaces/create-workflow-status-transition.interface';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { WorkflowStatusTransitionService } from '@feature/components/workflow-status-transition/workflow-status-transition.service';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CreateDialogData } from '@shared/interfaces';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TitleComponent } from '@shared/components/title/title.component';
import { MatSelectModule } from '@angular/material/select';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Observable } from 'rxjs/internal/Observable';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { EntityOrganismModel } from '@feature/components/reports/reports-filtering/model/entity-organism.model';
import { startWith } from 'rxjs/operators';
import { map } from 'rxjs';

@Component({
  selector: 'ai-create',
  standalone: true,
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
    MatSelectModule,
    AiDirectiveModule,
    MatCheckboxModule,
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent implements OnInit {
  @ViewChild('legalPersonInput')
  legalPersonInput!: ElementRef<HTMLInputElement>;

  allLegalPersons: ILegalPersonInterface[] = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  legalPersonCtrl = new FormControl({ value: '', disabled: true });

  filteredLegalPersons: Observable<ILegalPersonInterface[]> | undefined;
  initialLegalPersons: ILegalPersonInterface[] = [];

  announcer = inject(LiveAnnouncer);

  selectedOrganism: string = '';

  // para almacenar los organismos seleccionados y así habilitar o deshabilitar el includeChilds
  selectedOrganismList: string[] = [];

  entityOrganismList: EntityOrganismModel[] = [];

  createForm = new FormGroup<ICreateWorkflowStatusTransition>({
    techDischarge: new FormControl(false),
    transfExtStructure: new FormControl(false),
    transfAnotherOsde: new FormControl(false),
    transfStructureSameOsde: new FormControl(false),
    transfUebSameStructure: new FormControl(false),
  });

  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequired = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  constructor(
    private service: WorkflowStatusTransitionService,
    private dialogRef: MatDialogRef<CreateComponent>,
    private snackBar: SnackBarService,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT) {
      console.log('Editar transicion de flujo de trabajo...');
    }
  }

  ngOnInit(): void {
    console.log('do something...');
    this.filteredLegalPersons = this.legalPersonCtrl.valueChanges.pipe(
      startWith(null),
      map((legalPerson: string | null) =>
        legalPerson ? this.filter(legalPerson) : this.allLegalPersons.slice(),
      ),
    );
  }

  getTechDischarge() {
    return this.createForm.value.techDischarge;
  }

  getTransfExtStructure() {
    return this.createForm.value.transfExtStructure;
  }

  getTransfAnotherOsde() {
    return this.createForm.value.transfAnotherOsde;
  }

  getTransfStructureSameOsde() {
    return this.createForm.value.transfStructureSameOsde;
  }

  getTransfUebSameStructure() {
    return this.createForm.value.transfUebSameStructure;
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    console.log('Crear nueva transición de flujo de trabajo...');
  }

  trackLegalPerson(index: number, item: ILegalPersonInterface): string {
    return item.name;
  }

  trackOsde(index: number, item: ILegalPersonInterface): string {
    return item.name;
  }

  private openAlertDialog(): void {
    const dialogRef = this.dialog.open(MatDialog);
    dialogRef.afterClosed().subscribe((result) => {
      console.log('Cerrar alerta.');
    });
  }

  private filter(value: string): ILegalPersonInterface[] {
    const filterValue = value.toLowerCase();
    return this.allLegalPersons.filter((legalPerson) =>
      legalPerson.name.toLowerCase().includes(filterValue),
    );
  }
}
