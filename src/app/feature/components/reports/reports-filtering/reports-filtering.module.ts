import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportsFilteringRoutingModule } from './reports-filtering-routing.module';
import { ReportsFilteringService } from './reports-filtering.service';
import { ReportEquipmentWithEngineWithoutSerialNumberService } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.service';
import { ReportEntityAndBrandService } from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.service';
import { ReportEquipmentByEngineTypeService } from '@feature/components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.service';
import { ReportFilteringDataTransferService } from '@feature/components/reports/reports-filtering/report-filtering-data-transfer.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportsFilteringRoutingModule],
  providers: [
    ReportsFilteringService,
    ReportEquipmentWithEngineWithoutSerialNumberService,
    ReportEntityAndBrandService,
    ReportEquipmentByEngineTypeService,
    ReportFilteringDataTransferService,
  ],
})
export class ReportsFilteringModule {}
