import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { Observable, map, take } from 'rxjs';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { FIND_ALL_PAGINATION_LEGAL_PEOPLE } from '@shared/querys/legalPeople.queries';

@Injectable()
export class LegalPersonService implements IServeData<ILegalPerson> {
  constructor(
    private apollo: Apollo, // private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ILegalPerson>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [],
      searchFields,
      orSearchFields,
    };
    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_LEGAL_PEOPLE,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllPaginationLegalPerson: IPaginateOutDTO<ILegalPerson>;
            }
          ).findAllPaginationLegalPerson;
        }),
      );
  }
}
