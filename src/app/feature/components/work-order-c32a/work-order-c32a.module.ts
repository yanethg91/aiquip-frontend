import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkOrderC32ARoutingModule } from './work-order-c32a-routing.module';
import { WorkOrderC32AService } from './work-order-c32a.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, WorkOrderC32ARoutingModule, ApolloModule, HttpClientModule],
  providers: [WorkOrderC32AService],
})
export class WorkOrderC32AModule {}
