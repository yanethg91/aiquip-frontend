import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_LegalPerson } from './legal-person.queries';
import { CREATE_LegalPerson } from './legal-person.queries';
import { UPDATE_LegalPerson } from './legal-person.queries';
import { REMOVE_LegalPerson } from './legal-person.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ILegalPerson } from './interfaces/legal-person.interface';
import { ILegalPersonCreate } from './interfaces/legal-person-create.interface';
import { ILegalPersonUpdate } from './interfaces/legal-person-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class LegalPersonService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ILegalPerson>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getLegalPersons(page);
  }

  findOneResource(page: IPaginateDTO): Observable<ILegalPerson | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_LegalPerson,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllPaginationLegalPerson: IPaginateOutDTO<ILegalPerson>;
            }
          ).findAllPaginationLegalPerson.items[0];
        }),
      );
  }

  getLegalPersons(page: IPaginateDTO): Observable<IPaginateOutDTO<ILegalPerson>> {
    return this.apollo
      .watchQuery<{ findAllPaginationLegalPerson: IPaginateOutDTO<ILegalPerson> }>({
        query: GET_ALL_LegalPerson,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllPaginationLegalPerson;
        }),
      );
  }
  createLegalPerson(item: ILegalPersonCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_LegalPerson,
      variables: { input: item },
    });
  }
  updateLegalPerson(item: ILegalPersonUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_LegalPerson,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateLegalPerson: ILegalPerson;
            }
          ).updateLegalPerson;
        }),
      );
  }
  deleteLegalPerson(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_LegalPerson,
      variables: { ids },
    });
  }
}
