import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { operationRoutingModule } from './operation-routing.module';
import { OperationService } from './operation.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, operationRoutingModule],
  providers: [OperationService],
})
export class OperationModule {}
