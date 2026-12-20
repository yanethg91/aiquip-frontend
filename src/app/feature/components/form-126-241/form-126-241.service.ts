import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_Form126_241 } from './form-126-241.queries';
import { CREATE_CreateForm126_241 } from './form-126-241.queries';
import { UPDATE_UpdateForm126_241 } from './form-126-241.queries';
import { REMOVE_DeleteForm126_241 } from './form-126-241.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IForm126_241 } from './interfaces/form-126-241.interface';
import { IForm126_241Create } from './interfaces/form-126-241-create.interface';
import { IForm126_241Update } from './interfaces/form-126-241-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class Form126_241Service {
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
  ): Observable<IPaginateOutDTO<IForm126_241>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getForm126_241s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IForm126_241 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Form126_241,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              form126_241Records: IPaginateOutDTO<IForm126_241>;
            }
          ).form126_241Records.items[0];
        }),
      );
  }

  getForm126_241s(page: IPaginateDTO): Observable<IPaginateOutDTO<IForm126_241>> {
    return this.apollo
      .watchQuery<{ form126_241Records: IPaginateOutDTO<IForm126_241> }>({
        query: GET_ALL_Form126_241,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.form126_241Records;
        }),
      );
  }

  createForm126_241(item: IForm126_241Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateForm126_241,
      variables: { input: item },
    });
  }

  updateForm126_241(item: IForm126_241Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateForm126_241,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateForm126_241: IForm126_241;
            }
          ).updateForm126_241;
        }),
      );
  }

  deleteForm126_241(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteForm126_241,
      variables: { ids },
    });
  }
}
