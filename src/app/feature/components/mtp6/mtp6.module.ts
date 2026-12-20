import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp6RoutingModule } from './mtp6-routing.module';
import { Mtp6Service } from './mtp6.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp6RoutingModule],
  providers: [Mtp6Service],
})
export class Mtp6Module {}
