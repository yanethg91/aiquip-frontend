import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvOperatorAssignmentRoutingModule } from './inv-operator-assignment-routing.module';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvOperatorAssignmentRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvOperatorAssignmentService],
})
export class InvOperatorAssignmentModule {}
