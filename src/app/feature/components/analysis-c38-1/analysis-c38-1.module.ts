import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisC38_1RoutingModule } from './analysis-c38-1-routing.module';
import { AnalysisC38_1Service } from './analysis-c38-1.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, AnalysisC38_1RoutingModule, ApolloModule, HttpClientModule],
  providers: [AnalysisC38_1Service],
})
export class AnalysisC38_1Module {}
