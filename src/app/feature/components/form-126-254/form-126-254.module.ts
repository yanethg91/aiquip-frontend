import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form126_254RoutingModule } from './form-126-254-routing.module';
import { Form126_254Service } from './form-126-254.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, Form126_254RoutingModule, ApolloModule, HttpClientModule],
  providers: [Form126_254Service],
})
export class Form126_254Module {}
