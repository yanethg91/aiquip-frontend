import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BalanceMechanizationRoutingModule } from './balance-mechanization-routing.module';
import { BalanceMechanizationService } from './balance-mechanization.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, BalanceMechanizationRoutingModule],
  providers: [BalanceMechanizationService],
})
export class BalanceMechanizationModule {}
