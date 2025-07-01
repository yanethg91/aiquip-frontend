import { inject, ProviderToken } from '@angular/core';
import { FindOneResourceWorkflowStatusType } from '@shared/types/find-one-resource-workflow-status.type';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IFindOneResourceWorkflowStatus } from '@shared/interfaces/find-one-resource-workflow-status.interface';

export const createFindOneResourceFnWorkflowStatus = <
  T extends IFindOneResourceWorkflowStatus,
>(
  token: ProviderToken<T>,
): FindOneResourceWorkflowStatusType => {
  const service: T = inject(token);
  return (input: IPaginateDTO) => service.findOneResource(input);
};
