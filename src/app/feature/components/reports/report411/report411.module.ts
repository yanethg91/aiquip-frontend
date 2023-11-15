import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report411RoutingModule } from './report411-routing.module';
import { Report411Service } from './report411service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Report411RoutingModule],
  providers: [Report411Service],
})
export class Report411Module {}
