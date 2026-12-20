import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvDecommissioningRequestRoutingModule } from './inv-decommissioning-request-routing.module';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvDecommissioningRequestRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvDecommissioningRequestService],
})
export class InvDecommissioningRequestModule {}
