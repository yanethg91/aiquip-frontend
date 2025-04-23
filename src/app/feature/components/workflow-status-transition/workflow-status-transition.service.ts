import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { IWorkflowStatusTransition } from './interfaces/workflow-status-transition.interface';
import { GET_ALL_WORKFLOW_STATUS_TRANSITIONS } from './workflow-status-transition.queries';
import { map, Observable, take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkflowStatusTransitionService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IWorkflowStatusTransition>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    return this.findWorkflowStatusTransitions(page);
  }

  findOneResource(page: IPaginateDTO) {
    return this.apollo
      .watchQuery({
        query: GET_ALL_WORKFLOW_STATUS_TRANSITIONS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllPaginatedWorkflowStatusTransitions: IPaginateOutDTO<IWorkflowStatusTransition>;
            }
          ).findAllPaginatedWorkflowStatusTransitions.items[0];
        }),
      );
  }

  findWorkflowStatusTransitions(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IWorkflowStatusTransition>> {
    return this.apollo
      .watchQuery<{
        findAllPaginatedWorkflowStatusTransitions: IPaginateOutDTO<IWorkflowStatusTransition>;
      }>({
        query: GET_ALL_WORKFLOW_STATUS_TRANSITIONS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          console.log('Datos recuperados: ', data.data);
          return data.data.findAllPaginatedWorkflowStatusTransitions;
        }),
      );
  }
}
