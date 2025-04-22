import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkFlowStatusTransitionRoutingModule } from './workflow-status-transition-routing.module';
import { WorkflowStatusTransitionService } from './workflow-status-transition.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, WorkFlowStatusTransitionRoutingModule],
  providers: [WorkflowStatusTransitionService],
})
export class WorkflowStatusTransitionModule {}
