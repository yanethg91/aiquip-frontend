import { ExtraDataBase } from '@feature/components/inventary-equipment/extra-data/extra-data-base.class';
import { IWorkflowStatusData } from '@feature/components/workflow-status-transition/interfaces/workflow-status-data.interface';
import { Injectable } from '@angular/core';

@Injectable()
export class WorkflowStatusDataService extends ExtraDataBase<IWorkflowStatusData> {
  constructor() {
    super();
  }
}
