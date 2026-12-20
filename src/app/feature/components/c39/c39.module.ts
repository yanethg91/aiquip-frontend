import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { C39RoutingModule } from './c39-routing.module';
import { C39Service } from './c39.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, C39RoutingModule],
  providers: [C39Service],
})
export class BalanceC39Module {}
