import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TireBatteryRoutingModule } from './tire-battery-routing.module';
import { TireBatteryService } from './tire-battery.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, TireBatteryRoutingModule, ApolloModule, HttpClientModule],
  providers: [TireBatteryService],
})
export class TireBatteryModule {}
