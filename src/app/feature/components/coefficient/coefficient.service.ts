import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { map, take } from 'rxjs/operators';
import {
  GET_ALL_COEFFICIENT,
  CREATE_COEFFICIENT,
  UPDATE_COEFFICIENT,
  REMOVE_COEFFICIENT,
} from './coefficient.queries';
import { ICoefficient } from './interface/coefficient.interface';
import { ICoefficientCreate } from './interface/coefficient-create.interface';
import { ICoefficientUpdate } from './interface/coefficient-update.interface';

@Injectable()
export class CoefficientService implements IServeData<ICoefficient> {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ICoefficient>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getCoefficients(page);
  }

  findOneResource(
    page: IPaginateDTO,
  ): Observable<ICoefficient | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_COEFFICIENT,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map(
          (data) =>
            (
              data.data as {
                getCoefficient: IPaginateOutDTO<ICoefficient>;
              }
            ).getCoefficient.items[0],
        ),
      );
  }

  private getCoefficients(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<ICoefficient>> {
    return this.apollo
      .watchQuery<{ getCoefficient: IPaginateOutDTO<ICoefficient> }>({
        query: GET_ALL_COEFFICIENT,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.getCoefficient),
      );
  }

  createCoefficient(input: ICoefficientCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_COEFFICIENT,
      variables: { input },
    });
  }

  updateCoefficient(input: ICoefficientUpdate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: UPDATE_COEFFICIENT,
      variables: { input },
    });
  }

  deleteCoefficient(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_COEFFICIENT,
      variables: { ids },
    });
  }
}
