import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp9RoutingModule } from './mtp9-routing.module';
import { Mtp9Service } from './mtp9.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp9RoutingModule],
  providers: [Mtp9Service],
})
export class Mtp9Module {}
