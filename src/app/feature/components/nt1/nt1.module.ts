import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { nt1RoutingModule } from './nt1-routing.module';
import { Nt1Service } from './nt1.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, nt1RoutingModule],
  providers: [Nt1Service],
})
export class Nt1Module {}
