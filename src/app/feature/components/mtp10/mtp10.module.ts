import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp10RoutingModule } from './mtp10-routing.module';
import { Mtp10Service } from './mtp10.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp10RoutingModule],
  providers: [Mtp10Service],
})
export class Mtp10Module {}
