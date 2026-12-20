import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TariffRoutingModule } from './tariff-routing.module';
import { TariffService } from './tariff.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, TariffRoutingModule, ApolloModule, HttpClientModule],
  providers: [TariffService],
})
export class TariffModule {}
