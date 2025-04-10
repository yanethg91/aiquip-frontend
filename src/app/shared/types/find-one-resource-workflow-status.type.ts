import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';

export type FindOneResourceWorkflowStatusType = (
  input: IPaginateDTO,
) => Observable<IWorkflowStatus | undefined>;
