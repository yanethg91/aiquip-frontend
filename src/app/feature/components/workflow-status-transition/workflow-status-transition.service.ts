import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import {
  IFinalWorkflowStatus,
  IWorkflowStatusTransition,
} from './interfaces/workflow-status-transition.interface';
import {
  CREATE_WFS_TRANSITION,
  CREATE_WORKFLOW_STATUS_TRANSITION,
  DELETE_WORKFLOW_STATUS_TRANSITIONS,
  GET_ALL_WORKFLOW_STATUS_TRANSITIONS,
  UPDATE_WORKFLOW_STATUS_TRANSITION,
} from './workflow-status-transition.queries';
import { map, Observable, take } from 'rxjs';
import { IWorkflowStatusTransitionDatagrid } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition-datagrid.interface';
import { IWorkflowStatusTransitionCreateDto } from '@feature/components/workflow-status-transition/dto/workflow-status-transition.dto';
import { ICreateWfsTransition } from '@feature/components/workflow-status-transition/dto/create-wfs-transition.interface';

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
  ): Observable<IPaginateOutDTO<IWorkflowStatusTransitionDatagrid>> {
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
  ): Observable<IPaginateOutDTO<IWorkflowStatusTransitionDatagrid>> {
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
          const transformedData: IWorkflowStatusTransitionDatagrid[] = [];

          console.log(
            'Datos del back: ',
            data.data.findAllPaginatedWorkflowStatusTransitions.items,
          );

          for (const datum of data.data
            .findAllPaginatedWorkflowStatusTransitions.items) {
            for (const datumElement of datum.techLowTypes) {
              transformedData.push({
                id: datum.id,
                initialWorkflowStatus: datum.initialWorkflowStatus,
                finalWorkflowStatus: datum.finalWorkflowStatus || {
                  id: '',
                  name: 'N/A',
                },
                techLowType: datumElement,
                legalPersons: datum.legalPersons,
              });
            }
          }
          const dataResult: IPaginateOutDTO<IWorkflowStatusTransitionDatagrid> =
            {
              count: transformedData.length,
              items: transformedData,
            };
          console.log('Datos transformados: ', dataResult);
          return dataResult;
        }),
      );
  }

  create(workflowStatusTransition: IWorkflowStatusTransitionCreateDto) {
    return this.apollo.mutate({
      mutation: CREATE_WORKFLOW_STATUS_TRANSITION,
      variables: {
        input: workflowStatusTransition,
      },
    });
  }

  createWFSTransition(
    workflowStatusTransition: IWorkflowStatusTransitionCreateDto,
  ) {
    return this.apollo.mutate<{ createWFSTransition: ICreateWfsTransition }>({
      mutation: CREATE_WFS_TRANSITION,
      variables: {
        input: workflowStatusTransition,
      },
    });
  }

  update(workflowStatusTransition: IWorkflowStatusTransitionCreateDto) {
    return this.apollo.mutate({
      mutation: UPDATE_WORKFLOW_STATUS_TRANSITION,
      variables: {
        input: workflowStatusTransition,
      },
    });
  }

  delete(ids: string[]) {
    console.log('Objetos a eliminar: ', ids);
    return this.apollo.mutate({
      mutation: DELETE_WORKFLOW_STATUS_TRANSITIONS,
      variables: {
        ids: ids,
      },
    });
  }
}
