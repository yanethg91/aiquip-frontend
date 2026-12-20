import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvDecommissioningDocumentRoutingModule } from './inv-decommissioning-document-routing.module';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvDecommissioningDocumentRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvDecommissioningDocumentService],
})
export class InvDecommissioningDocumentModule {}
