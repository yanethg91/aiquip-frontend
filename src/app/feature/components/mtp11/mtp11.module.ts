import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp11RoutingModule } from './mtp11-routing.module';
import { Mtp11Service } from './mtp11.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp11RoutingModule],
  providers: [Mtp11Service],
})
export class Mtp11Module {}
