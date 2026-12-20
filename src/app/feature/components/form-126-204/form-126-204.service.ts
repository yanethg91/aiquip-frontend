import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_Form126_204 } from './form-126-204.queries';
import { CREATE_CreateForm126_204 } from './form-126-204.queries';
import { UPDATE_UpdateForm126_204 } from './form-126-204.queries';
import { REMOVE_DeleteForm126_204 } from './form-126-204.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IForm126_204 } from './interfaces/form-126-204.interface';
import { IForm126_204Create } from './interfaces/form-126-204-create.interface';
import { IForm126_204Update } from './interfaces/form-126-204-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class Form126_204Service {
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
  ): Observable<IPaginateOutDTO<IForm126_204>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getForm126_204s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IForm126_204 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Form126_204,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              form126_204Records: IPaginateOutDTO<IForm126_204>;
            }
          ).form126_204Records.items[0];
        }),
      );
  }

  getForm126_204s(page: IPaginateDTO): Observable<IPaginateOutDTO<IForm126_204>> {
    return this.apollo
      .watchQuery<{ form126_204Records: IPaginateOutDTO<IForm126_204> }>({
        query: GET_ALL_Form126_204,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.form126_204Records;
        }),
      );
  }

  createForm126_204(item: IForm126_204Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateForm126_204,
      variables: { input: item },
    });
  }

  updateForm126_204(item: IForm126_204Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateForm126_204,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateForm126_204: IForm126_204;
            }
          ).updateForm126_204;
        }),
      );
  }

  deleteForm126_204(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteForm126_204,
      variables: { ids },
    });
  }
}
