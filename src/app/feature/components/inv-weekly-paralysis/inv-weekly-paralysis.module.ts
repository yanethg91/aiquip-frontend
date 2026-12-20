import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvWeeklyParalysisRoutingModule } from './inv-weekly-paralysis-routing.module';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvWeeklyParalysisRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvWeeklyParalysisService],
})
export class InvWeeklyParalysisModule {}
