import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ICreateFormWorkflowStatusTransition } from '@shared/interfaces/create-form-workflow-status-transition.interface';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import { WorkflowStatusService } from '@feature/components/workflow-status/workflow-status.service';
import { inject, Injectable } from '@angular/core';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { TechLowTypeService } from '@feature/components/workflow-status-transition/tech-low-type.service';
import { IWorkflowStatusTransitionInterface } from '@feature/components/workflow-status-transition/dto/workflow-status-transition-interface.dto';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { SelectedLegalPersonService } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IWorkflowStatusTransitionDto } from '@feature/components/workflow-status-transition/dto/workflow-status-transition.dto';
import { WorkflowStatusTransitionService } from '@feature/components/workflow-status-transition/workflow-status-transition.service';
import { MatDialogRef } from '@angular/material/dialog';
import { CreateComponent } from '@feature/components/workflow-status-transition/create/create.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';

@Injectable()
export class CreatePresenter extends FormGroup<ICreateFormWorkflowStatusTransition> {
  techLowTypeDataSource:
    | IDatasourceAC<IPaginateOutDTO<ITechLowType>>
    | undefined;

  techLowTypeFields = ['techLowType.name'];
  techLowTypeValue = '';

  isLoading = true;
  loadError = false;

  techLowTypeItems: ITechLowType[] = [];

  initialWorkflowStatusDataSource:
    | IDatasourceAC<IPaginateOutDTO<IWorkflowStatus>>
    | undefined;

  initialWorkflowStatusFields = ['workflowStatus.name'];
  initialWorkflowStatusValue = '';

  finalWorkflowStatusDataSource:
    | IDatasourceAC<IPaginateOutDTO<IWorkflowStatus>>
    | undefined;

  finalWorkflowStatusFields = ['workflowStatus.name'];
  finalWorkflowStatusValue = '';

  public workflowStatusService: WorkflowStatusService = inject(
    WorkflowStatusService,
  );

  public techLowTypeService: TechLowTypeService = inject(TechLowTypeService);

  public selectedLegalPersonService: SelectedLegalPersonService = inject(
    SelectedLegalPersonService,
  );

  public workflowStatusTransitionService: WorkflowStatusTransitionService =
    inject(WorkflowStatusTransitionService);

  public dialogRef: MatDialogRef<CreateComponent> | undefined;

  public snackBarService: SnackBarService = inject(SnackBarService);

  constructor() {
    super({
      initialWorkflowStatus: new FormControl<IWorkflowStatus>(
        {} as IWorkflowStatus,
        {
          nonNullable: true,
          validators: [Validators.required, AiValidators.isObjectValidator],
        },
      ),
      finalWorkflowStatus: new FormControl<IWorkflowStatus>(
        {} as IWorkflowStatus,
        {
          nonNullable: true,
          validators: [Validators.required, AiValidators.isObjectValidator],
        },
      ),
      techLowTypes: new FormControl<ITechLowType[]>([] as ITechLowType[], {
        nonNullable: true,
        validators: [Validators.required, AiValidators.isObjectValidator],
      }),
      selectedLegalPersons: new FormControl<ILegalPersonInterface[]>(
        [] as ILegalPersonInterface[],
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
    });
    this.loadInitialWorkflowStatus();
    this.loadFinalWorkflowStatus();
    this.loadTechLowTypes();
    this.loadTechLowTypesItems();

    this.selectedLegalPersonService.selectedLegalPersons
      .pipe(takeUntilDestroyed())
      .subscribe((persons) => {
        this.get('selectedLegalPersons')?.setValue(persons);
        this.get('selectedLegalPersons')?.updateValueAndValidity();
      });
  }

  loadInitialWorkflowStatus() {
    this.initialWorkflowStatusDataSource = {
      load: (options: IPaginateDTO) => {
        return this.workflowStatusService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadFinalWorkflowStatus() {
    this.finalWorkflowStatusDataSource = {
      load: (options: IPaginateDTO) => {
        return this.workflowStatusService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  loadTechLowTypesItems() {
    this.techLowTypeService.findAll().subscribe({
      next: (data) => {
        for (const datum of data) {
          this.techLowTypeItems.push(datum);
        }
        console.log('Tipos de bajas: ', this.techLowTypeItems);
      },
      error: (err) => {
        console.log(
          'Error al tratar de obtener el listado de tipos de bajas...',
          err,
        );
      },
    });
  }

  loadTechLowTypes() {
    this.techLowTypeDataSource = {
      load: (options: IPaginateDTO) => {
        return this.techLowTypeService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  initialWorkflowStatusShowExpression(workflowStatus: IWorkflowStatus) {
    if (!workflowStatus) return '';
    return workflowStatus.name;
  }

  finalWorkflowStatusShowExpression(workflowStatus: IWorkflowStatus) {
    if (!workflowStatus) return '';
    return workflowStatus.name;
  }

  techLowTypeShowExpression(techLowType: ITechLowType) {
    if (!techLowType) return '';
    return techLowType.name;
  }

  // Función para comparar items (necesaria para que el select funcione correctamente con objetos)
  compareTechLowTypeItems(firstItem: ITechLowType, secondItem: ITechLowType) {
    return firstItem && secondItem
      ? firstItem.id === secondItem.id
      : firstItem === secondItem;
  }

  removeTechLowTypeItemFromSelection(itemToRemove: ITechLowType) {
    const currentSelection: ITechLowType[] =
      this.get('techLowTypes')?.value || [];
    const newSelection = currentSelection.filter(
      (item) => item.id !== itemToRemove.id,
    );
    this.get('techLowTypes')?.setValue(newSelection);
  }

  submit(): void {
    if (this.valid) {
      const formValues = this.value;

      const dto: IWorkflowStatusTransitionDto = {
        initialWorkflowStatusId: formValues.initialWorkflowStatus?.id || '',
        finalWorkflowStatusId: formValues.finalWorkflowStatus?.id || '',
        techLowTypeIds: formValues.techLowTypes?.map((type) => type.id) || [],
        legalPersonIds:
          formValues.selectedLegalPersons?.map(
            (legalPerson) => legalPerson.id,
          ) || [],
      };
      // Llamar al servicio para mandar los datos al backend...
      this.workflowStatusTransitionService.create(dto).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(
            GlobalFormInputsMessage.CREATE_SUCCESSFUL,
          );
          this.dialogRef?.close(false);
        },
        error: () => {
          this.snackBarService?.openSnackBar(
            GlobalFormInputsMessage.CREATE_ERROR,
            'error',
          );
          this.dialogRef?.close(false);
        },
      });
    }
  }
}
