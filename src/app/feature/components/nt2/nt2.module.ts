import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { nt2RoutingModule } from './nt2-routing.module';
import { Nt2Service } from './nt2.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, nt2RoutingModule],
  providers: [Nt2Service],
})
export class Nt2Module {}
