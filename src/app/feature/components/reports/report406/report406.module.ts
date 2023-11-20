import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report406Service } from './report406.service';
import { Report406RoutingModule } from './report406-routing.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, Report406RoutingModule],
  providers: [Report406Service],
})
export class Report406Module {}
