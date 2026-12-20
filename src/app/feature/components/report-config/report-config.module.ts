import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportConfigRoutingModule } from './report-config-routing.module';
import { ReportConfigService } from './report-config.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportConfigRoutingModule, ApolloModule, HttpClientModule],
  providers: [ReportConfigService],
})
export class ReportConfigModule {}
