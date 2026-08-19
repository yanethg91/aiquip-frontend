import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GreaseRoutingModule } from './grease-routing.module';
import { GreaseService } from './grease.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, GreaseRoutingModule],
  providers: [GreaseService],
})
export class GreaseModule {}