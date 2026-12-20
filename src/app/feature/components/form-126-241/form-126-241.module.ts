import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form126_241RoutingModule } from './form-126-241-routing.module';
import { Form126_241Service } from './form-126-241.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, Form126_241RoutingModule, ApolloModule, HttpClientModule],
  providers: [Form126_241Service],
})
export class Form126_241Module {}
