import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Mtp1RoutingModule } from './mtp1-routing.module';
import { Mtp1Service } from './mtp1.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp1RoutingModule],
  providers: [Mtp1Service],
})
export class Mtp1Module {}
