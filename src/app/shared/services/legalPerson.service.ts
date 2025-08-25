import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { Observable, map, take, tap } from 'rxjs';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import {
  FIND_ALL_PAGINATION_LEGAL_PEOPLE,
  FIND_ONE_LEGAL_PERSON_BY_ID,
} from '@shared/querys/legalPeople.queries';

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
      take: 200,
      sortField,
      select: [
        {
          key: 'legalPerson.legalPersonRegistry',
          alias: 'legalPersonRegistry',
        },
        { key: 'legalPerson.legalPersonType', alias: 'legalPersonType' },
        { key: 'legalPerson.municipality', alias: 'municipality' },
        { key: 'municipality.province', alias: 'province' },
      ],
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

  findOneById(id: string): Observable<ILegalPerson | null> {
    return this.apollo
      .watchQuery<{ findOneLegalPersonById: ILegalPerson | null }>({
        query: FIND_ONE_LEGAL_PERSON_BY_ID,
        variables: { id },
        fetchPolicy: 'no-cache', // Asegura que no se use caché
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          console.log(
            'Datos del server: ',
            data.data.findOneLegalPersonById ?? null,
          );
          return (
            data.data as {
              findOneLegalPersonById: ILegalPerson;
            }
          ).findOneLegalPersonById;
        }),
      );
  }
}
