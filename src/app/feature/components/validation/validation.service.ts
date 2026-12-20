import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  CREATE_BalanceValidation,
  GET_ALL_BalanceValidation,
  REMOVE_BalanceValidation,
  UPDATE_BalanceValidation,
} from './validation.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IBalanceValidation } from './interfaces/validation.interface';
import { IBalanceValidationCreate } from './interfaces/validation-create.interface';
import { IBalanceValidationUpdate } from './interfaces/validation-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class ValidationService {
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
  ): Observable<IPaginateOutDTO<IBalanceValidation>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getBalanceValidations(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IBalanceValidation | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_BalanceValidation,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              balanceValidations: IPaginateOutDTO<IBalanceValidation>;
            }
          ).balanceValidations.items[0];
        }),
      );
  }

  getBalanceValidations(page: IPaginateDTO): Observable<IPaginateOutDTO<IBalanceValidation>> {
    return this.apollo
      .watchQuery<{ balanceValidations: IPaginateOutDTO<IBalanceValidation> }>({
        query: GET_ALL_BalanceValidation,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.balanceValidations;
        }),
      );
  }

  createBalanceValidation(item: IBalanceValidationCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_BalanceValidation,
      variables: { input: item },
    });
  }

  updateBalanceValidation(item: IBalanceValidationUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_BalanceValidation,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateBalanceValidation: IBalanceValidation;
            }
          ).updateBalanceValidation;
        }),
      );
  }

  deleteBalanceValidation(ids: (string | number)[]) {
    return this.apollo.mutate({
      mutation: REMOVE_BalanceValidation,
      variables: { ids },
    });
  }
}
