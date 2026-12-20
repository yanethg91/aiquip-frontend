import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvDepreciationRoutingModule } from './inv-depreciation-routing.module';
import { InvDepreciationService } from './inv-depreciation.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvDepreciationRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvDepreciationService],
})
export class InvDepreciationModule {}
