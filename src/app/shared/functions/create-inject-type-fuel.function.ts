import { inject, ProviderToken } from '@angular/core';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IFindOneResourceServiceFuelType } from '@shared/interfaces';
import { FindOneResourceTypeFuelType } from '@shared/types';

export const createFindOneResourceFnFuelType = <
  T extends IFindOneResourceServiceFuelType,
>(
  token: ProviderToken<T>,
): FindOneResourceTypeFuelType => {
  const service: T = inject(token);

  return (input: IPaginateDTO) => service.findOneResource(input);
};
