import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report406RoutingModule } from './report406-routing.module';
import { Report406Service } from '@feature/components/reports/report406/report406.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Report406RoutingModule],
  providers: [Report406Service],
})
export class Report406Module {}
