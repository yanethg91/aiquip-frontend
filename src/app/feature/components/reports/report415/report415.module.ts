import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report415RoutingModule } from './report415-routing.module';
import { Report415Service } from './report415-service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Report415RoutingModule],
  providers: [Report415Service],
})
export class Report415Module {}
