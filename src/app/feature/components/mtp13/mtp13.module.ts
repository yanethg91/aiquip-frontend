import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp13RoutingModule } from './mtp13-routing.module';
import { Mtp13Service } from './mtp13.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp13RoutingModule],
  providers: [Mtp13Service],
})
export class Mtp13Module {}
