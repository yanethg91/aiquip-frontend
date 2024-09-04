import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportEquipmentWithEngineWithoutSerialNumberRoutingModule } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number-routing.module';
import { ReportEquipmentWithEngineWithoutSerialNumberService } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.service';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReportEquipmentWithEngineWithoutSerialNumberRoutingModule,
  ],
  providers: [ReportEquipmentWithEngineWithoutSerialNumberService],
})
export class ReportEquipmentWithEngineWithoutSerialNumberModule {}
