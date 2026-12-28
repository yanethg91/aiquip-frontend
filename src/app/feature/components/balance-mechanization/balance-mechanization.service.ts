import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  GET_ALL_BalanceMechanization,
  GET_MECHANIZATION_SUMMARY,
  GET_MECHANIZATION_CONSOLIDATED,
  CREATE_CreateBalanceMechanization,
  UPDATE_UpdateBalanceMechanization,
  REMOVE_DeleteBalanceMechanization,
} from './balance-mechanization.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IBalanceMechanization,
  IMechanizationConsolidated,
  IMechanizationSummary,
} from './interfaces/balance-mechanization.interface';
import { IBalanceMechanizationCreate } from './interfaces/balance-mechanization-create.interface';
import { IBalanceMechanizationUpdate } from './interfaces/balance-mechanization-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class BalanceMechanizationService {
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
  ): Observable<IPaginateOutDTO<IBalanceMechanization>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getReports(page);
  }

  getReports(page: IPaginateDTO): Observable<IPaginateOutDTO<IBalanceMechanization>> {
    return this.apollo
      .watchQuery<{ balanceMechanizationRecords: IPaginateOutDTO<IBalanceMechanization> }>({
        query: GET_ALL_BalanceMechanization,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.balanceMechanizationRecords),
      );
  }

  /** RF-BAL-12: resumen por año/UEB (grado de mecanización recalculado). */
  summary(year: string, entityCode?: string): Observable<IMechanizationSummary> {
    return this.apollo
      .watchQuery<{ mechanizationSummary: IMechanizationSummary }>({
        query: GET_MECHANIZATION_SUMMARY,
        variables: { year, entityCode: entityCode || null },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.mechanizationSummary),
      );
  }

  /** RF-BAL-12: consolidación anual por UEB (balance / tablero). */
  consolidated(year: string): Observable<IMechanizationConsolidated> {
    return this.apollo
      .watchQuery<{ mechanizationConsolidated: IMechanizationConsolidated }>({
        query: GET_MECHANIZATION_CONSOLIDATED,
        variables: { year },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => data.data.mechanizationConsolidated),
      );
  }

  createBalanceMechanization(item: IBalanceMechanizationCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateBalanceMechanization,
      variables: { input: item },
    });
  }

  updateBalanceMechanization(item: IBalanceMechanizationUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateBalanceMechanization,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateBalanceMechanization: IBalanceMechanization;
            }
          ).updateBalanceMechanization;
        }),
      );
  }

  deleteBalanceMechanization(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteBalanceMechanization,
      variables: { ids },
    });
  }
}
