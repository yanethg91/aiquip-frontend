import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp5RoutingModule } from './mtp5-routing.module';
import { Mtp5Service } from './mtp5.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp5RoutingModule],
  providers: [Mtp5Service],
})
export class Mtp5Module {}
