import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mtp42RoutingModule } from './mtp4-2-routing.module';
import { Mtp42Service } from './mtp4-2.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, Mtp42RoutingModule],
  providers: [Mtp42Service],
})
export class Mtp42Module {}
