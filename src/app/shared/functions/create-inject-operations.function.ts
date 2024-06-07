import { inject, ProviderToken } from '@angular/core';
import { IPaginateDTO } from '../components/data-grid/component/interface';
import { IFindOneResourceServicOperations } from '@shared/interfaces/find-one-resource-service-operations.interface';
import { FindOneResourceOperationsTypes } from '@shared/types/find-one-resource-operations.type';

export const createFindOneResourceFnOperations = <
  T extends IFindOneResourceServicOperations,
>(
  token: ProviderToken<T>,
): FindOneResourceOperationsTypes => {
  const service: T = inject(token);

  return (input: IPaginateDTO) => service.findOneResource(input);
};
