import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { nt4RoutingModule } from './nt4-routing.module';
import { Nt4Service } from './nt4.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, nt4RoutingModule],
  providers: [Nt4Service],
})
export class Nt4Module {}
