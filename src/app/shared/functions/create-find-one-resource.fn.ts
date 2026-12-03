import { inject, ProviderToken } from '@angular/core';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { Observable } from 'rxjs';

export interface IFindOneResourceService<T> {
  findOneResource: (input: IPaginateDTO) => Observable<T | undefined>;
}

export type FindOneResourceFn<T> = (input: IPaginateDTO) => Observable<T | undefined>;

export const createFindOneResourceFn = <T>(
  token: ProviderToken<{ findOneResource: (input: IPaginateDTO) => Observable<T | undefined> }>,
): FindOneResourceFn<T> => {
  const service = inject(token);
  return (input: IPaginateDTO) => service.findOneResource(input);
};