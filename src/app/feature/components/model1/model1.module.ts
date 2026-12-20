import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Model1RoutingModule } from './model1-routing.module';
import { Model1Service } from './model1.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Model1RoutingModule],
  providers: [Model1Service],
})
export class Model1Module {}
