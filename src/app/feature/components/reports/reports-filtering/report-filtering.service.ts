import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import {
  GET_ALL_CHILDRENS_NACION,
  GET_ALL_LEGAL_PERSONS,
} from '@feature/components/reports/reports-filtering/report-filtering.queries';
import { map, take } from 'rxjs';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteringService {
  constructor(private apollo: Apollo) {}

  findAllPagination(
    skip?: number,
    takeData?: number,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ) {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.apollo
      .watchQuery({
        query: GET_ALL_LEGAL_PERSONS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          const elements = data.data as {
            findAllPaginationLegalPerson: IPaginateOutDTO<ILegalPersonInterface>;
          };

          const filteredElements =
            elements.findAllPaginationLegalPerson.items.filter(
              (element) => element.name !== 'NACION',
            );
          const count = elements.findAllPaginationLegalPerson.count - 1;
          elements.findAllPaginationLegalPerson.count = count;
          elements.findAllPaginationLegalPerson.items = filteredElements;

          return elements.findAllPaginationLegalPerson;
        }),
      );
  }

  findAllInmediateChildrens(id: string) {
    return this.apollo
      .watchQuery({
        query: GET_ALL_CHILDRENS_NACION,
        variables: {
          id: id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          const result: ILegalPersonInterface[] = [];
          const elements = data.data as {
            findLegalPersonInmediateChilds: ILegalPersonInterface;
          };
          // @ts-expect-error is necessary for cast the following line as array
          for (const element of elements.findLegalPersonInmediateChilds) {
            const tempOsde: ILegalPersonInterface = {
              id: element.id,
              name: element.name,
            };
            result.push(tempOsde);
          }
          return result;
        }),
      );
  }

  exportToArrayElements() {
    let array: ILegalPersonInterface[] = [];
    this.findAllPagination(0, -1).subscribe((data) => {
      array = data.items;
    });
    console.log(array);
    return array;
  }
}
