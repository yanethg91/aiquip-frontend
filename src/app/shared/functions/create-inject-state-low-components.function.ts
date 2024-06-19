import { inject, ProviderToken } from '@angular/core';
import { IPaginateDTO } from '../components/data-grid/component/interface';
import { IFindOneResourceServicetateLowComponent } from '@shared/interfaces/find-one-resource-service-state-low-components.interface';
import { FindOneResourceTypeStateLowComponent } from '@shared/types/find-one-resource-state-low-components.type';

export const createFindOneResourceFnStateLowComponent = <
  T extends IFindOneResourceServicetateLowComponent,
>(
  token: ProviderToken<T>,
): FindOneResourceTypeStateLowComponent => {
  const service: T = inject(token);

  return (input: IPaginateDTO) => service.findOneResource(input);
};
