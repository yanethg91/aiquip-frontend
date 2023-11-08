// @Autor:Gianni Martinez
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportsFilteringRoutingModule } from './reports-filtering-routing.module';
import { ReportsFilteringService } from './reports-filtering.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportsFilteringRoutingModule],
  providers: [ReportsFilteringService],
})
export class ReportsFilteringModule {}
