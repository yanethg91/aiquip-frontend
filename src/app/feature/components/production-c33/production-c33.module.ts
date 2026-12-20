import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductionC33RoutingModule } from './production-c33-routing.module';
import { ProductionC33Service } from './production-c33.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, ProductionC33RoutingModule, ApolloModule, HttpClientModule],
  providers: [ProductionC33Service],
})
export class ProductionC33Module {}
