import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp12RoutingModule } from './mtp12-routing.module';
import { Mtp12Service } from './mtp12.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp12RoutingModule],
  providers: [Mtp12Service],
})
export class Mtp12Module {}
