import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvGpsLinkRoutingModule } from './inv-gps-link-routing.module';
import { InvGpsLinkService } from './inv-gps-link.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvGpsLinkRoutingModule],
  providers: [InvGpsLinkService],
})
export class InvGpsLinkModule {}
