import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp8RoutingModule } from './mtp8-routing.module';
import { Mtp8Service } from './mtp8.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp8RoutingModule],
  providers: [Mtp8Service],
})
export class Mtp8Module {}
