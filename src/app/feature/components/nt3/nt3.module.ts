import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { nt3RoutingModule } from './nt3-routing.module';
import { Nt3Service } from './nt3.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, nt3RoutingModule],
  providers: [Nt3Service],
})
export class Nt3Module {}
