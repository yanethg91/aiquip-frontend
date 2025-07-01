import { Injectable } from '@angular/core';
import {
  ISorting,
  ISearchFilter,
  IPaginateOutDTO,
  IPaginateDTO,
  IServeData,
} from '@shared/components/data-grid/component/interface';
import { IStructure } from '@shared/interfaces/structure.interface';
import {
  FIND_ALL_PAGINATION_STRUCTURE,
  GET_ORGANIZATION_ID_BY_LEGAL_PERSON,
} from '@shared/querys/strucure.queries';
import { Apollo } from 'apollo-angular';
import { Observable, take, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StructureService implements IServeData<IStructure> {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    takeData?: number,
    sortField?: ISorting,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IStructure>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [{ key: 'structure.organizationId', alias: 'organizationId' }],
      searchFields,
      orSearchFields,
    };

    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_STRUCTURE,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllPaginationStructure: IPaginateOutDTO<IStructure>;
            }
          ).findAllPaginationStructure;
        }),
      );
  }

  getOrganizationIdByLegalPersonId(
    legalPersonId: string,
  ): Observable<{ organizationIdByLegalPerson: string | null }> {
    return this.apollo
      .query<{ organizationIdByLegalPerson: string | null }>({
        query: GET_ORGANIZATION_ID_BY_LEGAL_PERSON,
        variables: { legalPersonId },
      })
      .pipe(
        map(({ data }) => data), // Extraemos los datos
      );
  }
}
