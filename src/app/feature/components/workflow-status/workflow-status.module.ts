import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkflowStatusRoutingModule } from '@feature/components/workflow-status/workflow-status-routing.module';
import { WorkflowStatusService } from '@feature/components/workflow-status/workflow-status.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, WorkflowStatusRoutingModule],
  providers: [WorkflowStatusService],
})
export class WorkflowStatusModule {}
