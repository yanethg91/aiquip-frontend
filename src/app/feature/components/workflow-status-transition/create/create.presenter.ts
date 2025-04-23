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

@Injectable()
export class CreatePresenter extends FormGroup<ICreateFormWorkflowStatusTransition> {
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

  constructor() {
    super({
      techDischarge: new FormControl(false),
      transfAnotherOsde: new FormControl(false),
      transfExtStructure: new FormControl(false),
      transfStructureSameOsde: new FormControl(false),
      transfUebSameStructure: new FormControl(false),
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
    });
    this.loadInitialWorkflowStatus();
    this.loadFinalWorkflowStatus();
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

  initialWorkflowStatusShowExpression(workflowStatus: IWorkflowStatus) {
    if (!workflowStatus) return '';
    return workflowStatus.name;
  }

  finalWorkflowStatusShowExpression(workflowStatus: IWorkflowStatus) {
    if (!workflowStatus) return '';
    return workflowStatus.name;
  }
}
