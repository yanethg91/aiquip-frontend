import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_LegalPersonRegistry } from './legal-person-registry.queries';
import { CREATE_LegalPersonRegistry } from './legal-person-registry.queries';
import { UPDATE_LegalPersonRegistry } from './legal-person-registry.queries';
import { REMOVE_LegalPersonRegistry } from './legal-person-registry.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ILegalPersonRegistry } from './interfaces/legal-person-registry.interface';
import { ILegalPersonRegistryCreate } from './interfaces/legal-person-registry-create.interface';
import { ILegalPersonRegistryUpdate } from './interfaces/legal-person-registry-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class LegalPersonRegistryService {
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
  ): Observable<IPaginateOutDTO<ILegalPersonRegistry>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getLegalPersonRegistrys(page);
  }

  findOneResource(page: IPaginateDTO): Observable<ILegalPersonRegistry | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_LegalPersonRegistry,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getLegalPersonRegistry: IPaginateOutDTO<ILegalPersonRegistry>;
            }
          ).getLegalPersonRegistry.items[0];
        }),
      );
  }

  getLegalPersonRegistrys(page: IPaginateDTO): Observable<IPaginateOutDTO<ILegalPersonRegistry>> {
    return this.apollo
      .watchQuery<{ getLegalPersonRegistry: IPaginateOutDTO<ILegalPersonRegistry> }>({
        query: GET_ALL_LegalPersonRegistry,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getLegalPersonRegistry;
        }),
      );
  }
  createLegalPersonRegistry(item: ILegalPersonRegistryCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_LegalPersonRegistry,
      variables: { input: item },
    });
  }
  updateLegalPersonRegistry(item: ILegalPersonRegistryUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_LegalPersonRegistry,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateLegalPersonRegistry: ILegalPersonRegistry;
            }
          ).updateLegalPersonRegistry;
        }),
      );
  }
  deleteLegalPersonRegistry(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_LegalPersonRegistry,
      variables: { ids },
    });
  }
}
