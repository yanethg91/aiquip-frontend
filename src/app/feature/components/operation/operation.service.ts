import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Operation } from './operation.queries';
import { CREATE_Operation } from './operation.queries';
import { UPDATE_Operation } from './operation.queries';
import { REMOVE_Operation } from './operation.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IOperation } from './interfaces/operation.interface';
import { IOperationCreate } from './interfaces/operation-create.interface';
import { IOperationUpdate } from './interfaces/operation-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class OperationService {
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
  ): Observable<IPaginateOutDTO<IOperation>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getOperations(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IOperation | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Operation,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getOperations: IPaginateOutDTO<IOperation>;
            }
          ).getOperations.items[0];
        }),
      );
  }

  getOperations(page: IPaginateDTO): Observable<IPaginateOutDTO<IOperation>> {
    return this.apollo
      .watchQuery<{ getOperations: IPaginateOutDTO<IOperation> }>({
        query: GET_ALL_Operation,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getOperations;
        }),
      );
  }
  createOperation(item: IOperationCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Operation,
      variables: { input: item },
    });
  }
  updateOperation(item: IOperationUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Operation,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateOperation: IOperation;
            }
          ).updateOperation;
        }),
      );
  }
  deleteOperation(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Operation,
      variables: { ids },
    });
  }
}
