import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { t4RoutingModule } from './t4-routing.module';
import { T4Service } from './t4.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, t4RoutingModule],
  providers: [T4Service],
})
export class T4Module {}
