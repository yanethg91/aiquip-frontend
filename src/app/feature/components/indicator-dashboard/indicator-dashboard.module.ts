import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndicatorDashboardRoutingModule } from './indicator-dashboard-routing.module';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, IndicatorDashboardRoutingModule, ApolloModule, HttpClientModule],
  providers: [IndicatorDashboardService],
})
export class IndicatorDashboardModule {}
