import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';
import { IFindOneResourceService } from '@shared/interfaces/find-one-resource-service.interface';
import { Apollo } from 'apollo-angular';
import { BehaviorSubject, map, Observable, take } from 'rxjs';
import {
  FIND_ONE_LEGAL_PERSON_BY_ID,
  GET_ALL_LEGAL_PERSON_EXCEPT_NATION,
  GET_ALL_LEGAL_PERSONS,
} from '@feature/components/workflow-status-transition/legal-person.queries';
import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { SelectedLegalPersonService } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.service';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';

@Injectable()
export class AllLegalPersonService
  implements IServeData<ILegalPersonInterface>, IFindOneResourceService
{
  id: string = '';
  name: string = '';
  registryCode: string = '';

  updateSubjectBehavior: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);

  changeValueSubjectBehavior: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);

  fields: ISearchFilter[] = [] ?? null;

  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
    private selectedLegalPersonService: SelectedLegalPersonService,
  ) {}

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
    if (this.id !== '') {
      page.searchFields?.push({
        field: 'legalPerson.id',
        operation: 'DISTINCT' as AllowedOperation,
        values: this.id,
      });
    }
    if (this.selectedLegalPersonService.dataArray().length > 0) {
      for (const iterator of this.selectedLegalPersonService.dataArray()) {
        page.searchFields?.push({
          field: 'legalPerson.id',
          operation: 'DISTINCT' as AllowedOperation,
          values: [iterator],
        });
      }
    }

    return this.findLegalPersons(page);
  }

  findLegalPersons(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<ILegalPersonInterface>> {
    return this.apollo
      .watchQuery<{
        findAllExceptNation: IPaginateOutDTO<ILegalPersonInterface>;
      }>({
        query: GET_ALL_LEGAL_PERSON_EXCEPT_NATION,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          // Se utiliza para eliminar el nodo NACION del listado de entidades.
          data.data.findAllExceptNation.items.splice(0, 1);
          return data.data.findAllExceptNation;
        }),
      );
  }

  findOneById(id: string): Observable<ILegalPersonInterface> {
    return this.apollo
      .watchQuery({
        query: FIND_ONE_LEGAL_PERSON_BY_ID,
        variables: {
          id: id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOneLegalPersonById: ILegalPersonInterface;
            }
          ).findOneLegalPersonById;
        }),
      );
  }

  findOneResource(
    page: IPaginateDTO,
  ): Observable<ILegalPersonInterface | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_LEGAL_PERSON_EXCEPT_NATION,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllExceptNation: IPaginateOutDTO<ILegalPersonInterface>;
            }
          ).findAllExceptNation.items[0];
        }),
      );
  }
}
