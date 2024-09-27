import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportEntityAndBrandRoutingModule } from './report-entity-and-brand-routing.module';
import { ReportEntityAndBrandService } from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.service';
import { ReportFilteringDataTransferService } from '@feature/components/reports/reports-filtering/report-filtering-data-transfer.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportEntityAndBrandRoutingModule],
  providers: [ReportEntityAndBrandService, ReportFilteringDataTransferService],
})
export class ReportEntityAndBrandModule {}
