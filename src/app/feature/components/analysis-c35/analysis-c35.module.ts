import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisC35RoutingModule } from './analysis-c35-routing.module';
import { AnalysisC35Service } from './analysis-c35.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, AnalysisC35RoutingModule, ApolloModule, HttpClientModule],
  providers: [AnalysisC35Service],
})
export class AnalysisC35Module {}
