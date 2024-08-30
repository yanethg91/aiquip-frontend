import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportDepreciationRoutingModule } from '@feature/components/reports/report-depreciation/report-depreciation-routing.module';
import { ReportDepreciationService } from '@feature/components/reports/report-depreciation/report-depreciation.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportDepreciationRoutingModule],
  providers: [ReportDepreciationService],
})
export class ReportDepreciationModule {}
