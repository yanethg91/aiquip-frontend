import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportUnsuscribeRequestRoutingModule } from './report-unsuscribe-request-routing.module';
import { ReportUnsuscribeRequestService } from './report-unsuscribe-request.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportUnsuscribeRequestRoutingModule],
  providers: [ReportUnsuscribeRequestService],
})
export class ReportUnsuscribeRequestModule {}
