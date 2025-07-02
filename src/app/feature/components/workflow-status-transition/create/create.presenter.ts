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
import {
  IWorkflowStatusTransitionCreateDto,
  IWorkflowStatusTransitionUpdateDto,
} from '@feature/components/workflow-status-transition/dto/workflow-status-transition.dto';
import { WorkflowStatusTransitionService } from '@feature/components/workflow-status-transition/workflow-status-transition.service';
import { MatDialogRef } from '@angular/material/dialog';
import { CreateComponent } from '@feature/components/workflow-status-transition/create/create.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { BehaviorSubject, Subject } from 'rxjs';
import { ICreateWfsTransition } from '@feature/components/workflow-status-transition/dto/create-wfs-transition.interface';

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

  public techLowTypeItemsLoaded = new BehaviorSubject<boolean>(false);
  public techLowTypeItems$ = this.techLowTypeItemsLoaded.asObservable();

  public selectionTechLowTypesUpdated = new Subject<void>();
  public selectionTechLowTypesUpdated$ =
    this.selectionTechLowTypesUpdated.asObservable();

  private _transitionId: string | null = null;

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
        this.techLowTypeItems = [...data];
        this.techLowTypeItemsLoaded.next(true);
        console.log('Tipos de bajas cargados: ', this.techLowTypeItems);

        // Si estamos editando, forzar la actualización
        if (this.get('techLowTypes')?.value?.length) {
          console.log(
            'TechLowTypes a editar: ',
            this.get('techLowTypes')?.value,
          );
          this.updateTechLowTypesSelection();
        }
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
    if (!firstItem || !secondItem) return false;
    // Comparar por ID si ambos objetos lo tienen
    if (firstItem.id && secondItem.id) {
      return firstItem.id === secondItem.id;
    }
    // Comparación por referencia como fallback
    return firstItem === secondItem;
  }

  removeTechLowTypeItemFromSelection(itemToRemove: ITechLowType) {
    const currentSelection: ITechLowType[] =
      this.get('techLowTypes')?.value || [];
    const newSelection = currentSelection.filter(
      (item) => item.id !== itemToRemove.id,
    );
    this.get('techLowTypes')?.setValue(newSelection);
  }

  pathFormWithData(data: IWorkflowStatusTransitionInterface): void {
    console.log('Data: ', data);
    if (data.initialWorkflowStatus) {
      this.get('initialWorkflowStatus')?.setValue(data.initialWorkflowStatus);
    }
    if (data.finalWorkflowStatus) {
      this.get('finalWorkflowStatus')?.setValue(data.finalWorkflowStatus);
    }
    if (data.techLowTypes) {
      console.log('Setting initial techLowTypes:', data.techLowTypes);
      this.get('techLowTypes')?.setValue(data.techLowTypes);
      // Si ya hay items cargados, actualizar selección inmediatamente
      if (this.techLowTypeItems.length > 0) {
        this.updateTechLowTypesSelection();
      }
    }
    if (data.selectedLegalPersons) {
      this.get('selectedLegalPersons')?.setValue(data.selectedLegalPersons);
      this.selectedLegalPersonService.setSelectedLegalPersons(
        data.selectedLegalPersons,
      );
    }
  }

  setTransitionId(id: string): void {
    this._transitionId = id;
  }

  submit(createType: CrudDialogTypeEnum): void {
    if (this.valid) {
      const formValues = this.value;
      // Llamar al servicio para mandar los datos al backend...
      if (createType === CrudDialogTypeEnum.CREATE) {
        const dto: IWorkflowStatusTransitionCreateDto = {
          initialWorkflowStatusId: formValues.initialWorkflowStatus?.id || '',
          finalWorkflowStatusId: formValues.finalWorkflowStatus?.id || '',
          techLowTypeIds: formValues.techLowTypes?.map((type) => type.id) || [],
          legalPersonIds:
            formValues.selectedLegalPersons?.map(
              (legalPerson) => legalPerson.id,
            ) || [],
        };

        console.log('Datos a crear: ', dto);
        this.handleCreate(dto);
      } else {
        const dto: IWorkflowStatusTransitionUpdateDto = {
          id: this._transitionId || '',
          initialWorkflowStatusId: formValues.initialWorkflowStatus?.id || '',
          finalWorkflowStatusId: formValues.finalWorkflowStatus?.id || '',
          techLowTypeIds: formValues.techLowTypes?.map((type) => type.id) || [],
          legalPersonIds:
            formValues.selectedLegalPersons?.map(
              (legalPerson) => legalPerson.id,
            ) || [],
        };

        console.log('Datos a editar: ', dto);
        this.handleUpdate(dto);
      }
    }
  }

  public updateTechLowTypesSelection() {
    setTimeout(() => {
      const currentValues: ITechLowType[] =
        this.get('techLowTypes')?.value || [];
      console.log('Current values before filter:', currentValues);
      console.log('Available items:', this.techLowTypeItems);

      const validItems = currentValues.filter((val) =>
        this.techLowTypeItems.some((item) => {
          const match = item.name === val.name;
          console.log(`Comparing: ${item.name} vs ${val.name} -> ${match}`);
          return match;
        }),
      );

      console.log('Valid items after filter:', validItems);
      this.get('techLowTypes')?.setValue(validItems, { emitEvent: false });
      this.get('techLowTypes')?.updateValueAndValidity();

      this.selectionTechLowTypesUpdated.next(); // Notificar al componente
    });
  }

  private handleCreate(dto: IWorkflowStatusTransitionCreateDto): void {
    this.workflowStatusTransitionService.createWFSTransition(dto).subscribe({
      next: ({ data }) => {
        const result = data?.createWFSTransition;

        if (!result) {
          this.snackBarService?.openSnackBar(
            'No se recibió respuesta del servidor.',
            'error',
          );
          return;
        }

        if (result.success) {
          this.handleSuccess(result);
        } else {
          this.handlePartialSuccess(result);
        }
      },
      error: (err) => this.handleError(err),
    });

    // this.workflowStatusTransitionService.create(dto).subscribe({
    //   next: () => {
    //     this.snackBarService?.openSnackBar(
    //       GlobalFormInputsMessage.CREATE_SUCCESSFUL,
    //     );
    //     this.dialogRef?.close(true);
    //   },
    //   error: () => {
    //     this.snackBarService?.openSnackBar(
    //       GlobalFormInputsMessage.CREATE_ERROR,
    //       'error',
    //     );
    //   },
    // });
  }

  private handleUpdate(dto: IWorkflowStatusTransitionCreateDto): void {
    if (!this._transitionId) return;

    this.workflowStatusTransitionService.update(dto).subscribe({
      next: () => {
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.UPDATE_SUCCESSFUL,
        );
        this.dialogRef?.close(true);
      },
      error: () => {
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.UPDATE_ERROR,
          'error',
        );
      },
    });
  }

  private handleSuccess(result: ICreateWfsTransition): void {
    let message = result.message || 'Transición creada exitosamente';

    if (result.skippedCount > 0) {
      message = this.buildPartialSuccessMessage(result);
    }

    this.snackBarService.openSnackBar(
      message,
      result.skippedCount > 0 ? 'warning' : 'success',
    );

    this.dialogRef?.close(true);
  }

  private handlePartialSuccess(result: ICreateWfsTransition): void {
    const message =
      result.message ||
      `No se crearon transiciones. ${result.skippedCount} ya existían.`;

    this.snackBarService.openSnackBar(message, 'warning');
  }

  private handleError(error: any): void {
    console.error('Error:', error);
    const message = error.message || 'Error al crear la transición';
    this.snackBarService.openSnackBar(message, 'error');
  }

  private buildPartialSuccessMessage(result: ICreateWfsTransition): string {
    const parts = [];

    if (result.createdCount > 0) {
      parts.push(`Se crearon ${result.createdCount} transiciones`);
    }

    if (result.skippedCount > 0) {
      parts.push(`${result.skippedCount} ya existían`);

      if (
        !result.existingTechLowTypeIds ||
        result.existingTechLowTypeIds.length > 0
      ) {
        parts.push(
          `(IDs existentes: ${result.existingTechLowTypeIds?.join(', ')})`,
        );
      }
    }

    return parts.join('. ');
  }
}
