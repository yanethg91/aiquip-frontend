import { IFindOneResourceServiceModel126254 } from '@shared/interfaces';
import { inject, ProviderToken } from '@angular/core';
import { FindOneResourceTypeModel126254 } from '@shared/types';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';

export const createFindOneResourceFnModel126254 = <
  T extends IFindOneResourceServiceModel126254,
>(
  token: ProviderToken<T>,
): FindOneResourceTypeModel126254 => {
  const service: T = inject(token);

  return (input: IPaginateDTO) => service.findOneResource(input);
};
