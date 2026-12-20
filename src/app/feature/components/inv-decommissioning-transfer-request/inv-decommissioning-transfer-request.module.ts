import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvDecommissioningTransferRequestRoutingModule } from './inv-decommissioning-transfer-request-routing.module';
import { InvDecommissioningTransferRequestService } from './inv-decommissioning-transfer-request.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvDecommissioningTransferRequestRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvDecommissioningTransferRequestService],
})
export class InvDecommissioningTransferRequestModule {}
