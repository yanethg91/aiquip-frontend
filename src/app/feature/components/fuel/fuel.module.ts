import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FuelRoutingModule } from './fuel-routing.module';
import { FuelService } from './fuel.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, FuelRoutingModule],
  providers: [FuelService],
})
export class FuelModule {}