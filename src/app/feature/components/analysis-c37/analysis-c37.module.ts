import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisC37RoutingModule } from './analysis-c37-routing.module';
import { AnalysisC37Service } from './analysis-c37.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, AnalysisC37RoutingModule, ApolloModule, HttpClientModule],
  providers: [AnalysisC37Service],
})
export class AnalysisC37Module {}
