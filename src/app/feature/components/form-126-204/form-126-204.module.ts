import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form126_204RoutingModule } from './form-126-204-routing.module';
import { Form126_204Service } from './form-126-204.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, Form126_204RoutingModule, ApolloModule, HttpClientModule],
  providers: [Form126_204Service],
})
export class Form126_204Module {}
