import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_Form126_254 } from './form-126-254.queries';
import { CREATE_CreateForm126_254 } from './form-126-254.queries';
import { UPDATE_UpdateForm126_254 } from './form-126-254.queries';
import { REMOVE_DeleteForm126_254 } from './form-126-254.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IForm126_254 } from './interfaces/form-126-254.interface';
import { IForm126_254Create } from './interfaces/form-126-254-create.interface';
import { IForm126_254Update } from './interfaces/form-126-254-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class Form126_254Service {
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
  ): Observable<IPaginateOutDTO<IForm126_254>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getForm126_254s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IForm126_254 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Form126_254,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              form126_254Records: IPaginateOutDTO<IForm126_254>;
            }
          ).form126_254Records.items[0];
        }),
      );
  }

  getForm126_254s(page: IPaginateDTO): Observable<IPaginateOutDTO<IForm126_254>> {
    return this.apollo
      .watchQuery<{ form126_254Records: IPaginateOutDTO<IForm126_254> }>({
        query: GET_ALL_Form126_254,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.form126_254Records;
        }),
      );
  }

  createForm126_254(item: IForm126_254Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateForm126_254,
      variables: { input: item },
    });
  }

  updateForm126_254(item: IForm126_254Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateForm126_254,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateForm126_254: IForm126_254;
            }
          ).updateForm126_254;
        }),
      );
  }

  deleteForm126_254(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteForm126_254,
      variables: { ids },
    });
  }
}
