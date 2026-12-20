import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvTransferRoutingModule } from './inv-transfer-routing.module';
import { InvTransferService } from './inv-transfer.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvTransferRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvTransferService],
})
export class InvTransferModule {}
