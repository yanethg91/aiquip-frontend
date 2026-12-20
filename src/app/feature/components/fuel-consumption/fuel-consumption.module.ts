import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FuelConsumptionRoutingModule } from './fuel-consumption-routing.module';
import { FuelConsumptionService } from './fuel-consumption.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, FuelConsumptionRoutingModule, ApolloModule, HttpClientModule],
  providers: [FuelConsumptionService],
})
export class FuelConsumptionModule {}
