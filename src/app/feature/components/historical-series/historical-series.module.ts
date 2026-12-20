import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoricalSeriesRoutingModule } from './historical-series-routing.module';
import { HistoricalSeriesService } from './historical-series.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, HistoricalSeriesRoutingModule, ApolloModule, HttpClientModule],
  providers: [HistoricalSeriesService],
})
export class HistoricalSeriesModule {}
