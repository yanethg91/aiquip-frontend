import { Injectable } from '@angular/core';
import { TechLowTypeService } from '@feature/components/workflow-status-transition/tech-low-type.service';
import { WorkflowStatusService } from '@feature/components/workflow-status/workflow-status.service';
import { forkJoin, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DowngradeDataLoaderService {
  constructor(
    private workFlowStatusService: WorkflowStatusService,
    private techLowTypeService: TechLowTypeService,
  ) {}

  /**
   * Carga los UUID de estado y tipo de baja según los typeId proporcionados.
   * Loggea los resultados antes de devolverlos.
   * @param workflowStatusTypeId ID del estado WorkflowStatus
   * @param techLowTypeTypeId ID del tipo de baja TechLowType
   * @returns Un Observable con los UUID en un objeto { stateID, downgradeTypeID }
   */
  loadStatusAndType(
    workflowStatusTypeId: number,
    techLowTypeTypeId: number,
  ): Observable<{ stateID: string; downgradeTypeID: string }> {
    return forkJoin({
      stateID: this.workFlowStatusService
        .findByTypeId(workflowStatusTypeId)
        .pipe(
          map(
            (response) =>
              response?.id ?? 'Error: No se encontró WorkflowStatus',
          ),
        ),
      downgradeTypeID: this.techLowTypeService
        .findByTypeId(techLowTypeTypeId)
        .pipe(
          map(
            (response) => response?.id ?? 'Error: No se encontró TechLowType',
          ),
        ),
    });
  }
}
