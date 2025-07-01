import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { Apollo } from 'apollo-angular';
import { Injectable } from '@angular/core';
import { map, Observable, take } from 'rxjs';
import { GET_ALL_LEGAL_PERSONS } from '@feature/components/workflow-status-transition/legal-person.queries';

@Injectable()
export class LegalPersonService implements IServeData<ILegalPersonInterface> {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ILegalPersonInterface>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.findLegalPersons(page);
  }

  findLegalPersons(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<ILegalPersonInterface>> {
    return this.apollo
      .watchQuery<{
        findAllPaginationLegalPerson: IPaginateOutDTO<ILegalPersonInterface>;
      }>({
        query: GET_ALL_LEGAL_PERSONS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllPaginationLegalPerson;
        }),
      );
  }
}
