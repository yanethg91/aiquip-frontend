import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';

import { delay, map, of, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IStateLowComponents } from './interfaces/state-low-components.interface';
import { IStateLowComponentsCreate } from '@feature/components/state-low-components/interfaces/state-low-components-create.interface';
import { IStateLowComponentsUpdate } from '@feature/components/state-low-components/interfaces/state-low-components-update.interface';
import {
  CREATE_LOW_COMPONENT_STATES,
  GET_ALL_LOW_COMPONENT_STATES,
  REMOVE_LOW_COMPONENT_STATES,
  UPDATE_LOW_COMPONENT_STATES,
} from '@feature/components/state-low-components/state-low-components.queries';

@Injectable()
export class StateLowComponentsService
  implements IServeData<IStateLowComponents>
{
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
  ): Observable<IPaginateOutDTO<IStateLowComponents>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getLowComponentsState(page);
  }

  findOneResource(
    page: IPaginateDTO,
  ): Observable<IStateLowComponents | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_LOW_COMPONENT_STATES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getDowngradeComponentState: IPaginateOutDTO<IStateLowComponents>;
            }
          ).getDowngradeComponentState.items[0];
        }),
      );
  }

  getLowComponentsState(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IStateLowComponents>> {
    return this.apollo
      .watchQuery<{
        getDowngradeComponentState: IPaginateOutDTO<IStateLowComponents>;
      }>({
        query: GET_ALL_LOW_COMPONENT_STATES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getDowngradeComponentState;
        }),
      );
  }

  createLowComponentState(
    lowComponentState: IStateLowComponentsCreate,
  ): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_LOW_COMPONENT_STATES,
      variables: {
        input: lowComponentState,
      },
    });
  }

  updateLowComponentsState(
    lowComponentState: IStateLowComponentsUpdate,
  ): Observable<unknown> {
    return this.apollo.mutate({
      mutation: UPDATE_LOW_COMPONENT_STATES,
      variables: {
        input: lowComponentState,
      },
    });
  }

  deleteLowComponents(lowComponentStatesIds: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_LOW_COMPONENT_STATES,
      variables: {
        ids: lowComponentStatesIds,
      },
    });
  }
}
