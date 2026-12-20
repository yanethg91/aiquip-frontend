import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UtilizationC34RoutingModule } from './utilization-c34-routing.module';
import { UtilizationC34Service } from './utilization-c34.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, UtilizationC34RoutingModule, ApolloModule, HttpClientModule],
  providers: [UtilizationC34Service],
})
export class UtilizationC34Module {}
