import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalysisC38_2RoutingModule } from './analysis-c38-2-routing.module';
import { AnalysisC38_2Service } from './analysis-c38-2.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, AnalysisC38_2RoutingModule, ApolloModule, HttpClientModule],
  providers: [AnalysisC38_2Service],
})
export class AnalysisC38_2Module {}
