import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Model2RoutingModule } from './model2-routing.module';
import { Model2Service } from './model2.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Model2RoutingModule],
  providers: [Model2Service],
})
export class Model2Module {}
