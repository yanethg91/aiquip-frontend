import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IWorkflowStatusCreate } from '@feature/components/workflow-status/interfaces/workflow-status-create.interface';
import { IWorkflowStatusUpdate } from '@feature/components/workflow-status/interfaces/workflow-status-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import {
  CREATE_WORKFLOW_STATUS,
  DELETE_WORKFLOW_STATUS,
  GET_ALL_WORKFLOW_STATUS,
  GET_WORKFLOW_STATUS_BY_TYPE_ID,
  UPDATE_WORKFLOW_STATUS,
} from '@feature/components/workflow-status/workflow-status.queries';
import { catchError, map, Observable, of, take, tap } from 'rxjs';

@Injectable()
export class WorkflowStatusService implements IServeData<IWorkflowStatus> {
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
  ): Observable<IPaginateOutDTO<IWorkflowStatus>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    return this.findWorkflowStatus(page);
  }

  findOneResource(page: IPaginateDTO) {
    return this.apollo
      .watchQuery({
        query: GET_ALL_WORKFLOW_STATUS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findAllPaginatedWorkflowStatus: IPaginateOutDTO<IWorkflowStatus>;
            }
          ).findAllPaginatedWorkflowStatus.items[0];
        }),
      );
  }

  findWorkflowStatus(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IWorkflowStatus>> {
    return this.apollo
      .watchQuery<{
        findAllPaginatedWorkflowStatus: IPaginateOutDTO<IWorkflowStatus>;
      }>({
        query: GET_ALL_WORKFLOW_STATUS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.findAllPaginatedWorkflowStatus;
        }),
      );
  }

  createWorkflowStatus(workflowStatus: IWorkflowStatusCreate) {
    console.log('Objeto a crear: ', workflowStatus);
    return this.apollo.mutate({
      mutation: CREATE_WORKFLOW_STATUS,
      variables: {
        input: workflowStatus,
      },
    });
  }

  updateWorkflowStatus(workflowStatus: IWorkflowStatusUpdate) {
    console.log('Objeto a actualizar: ', workflowStatus);
    return this.apollo.mutate({
      mutation: UPDATE_WORKFLOW_STATUS,
      variables: {
        input: workflowStatus,
      },
    });
  }

  deleteWorkflowStatus(workflowStatuesIds: string[]) {
    console.log('Objetos a eliminar: ', workflowStatuesIds);
    return this.apollo.mutate({
      mutation: DELETE_WORKFLOW_STATUS,
      variables: {
        ids: workflowStatuesIds,
      },
    });
  }

  findByTypeId(typeId: number): Observable<IWorkflowStatus | null> {
    return this.apollo
      .watchQuery({
        query: GET_WORKFLOW_STATUS_BY_TYPE_ID,
        variables: { typeId },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          const result = (
            data.data as { findOneWorkflowStatusByTypeId: IWorkflowStatus }
          ).findOneWorkflowStatusByTypeId;
          return result ?? null;
        }),
        catchError(() => of(null)),
      );
  }
}
