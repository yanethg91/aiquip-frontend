import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportEquipmentWithoutSerialNumberRoutingModule } from './report-equipment-without-serial-number-routing.module';
import { ReportEquipmentWithoutSerialNumberService } from './report-equipment-without-serial-number.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportEquipmentWithoutSerialNumberRoutingModule],
  providers: [ReportEquipmentWithoutSerialNumberService],
})
export class ReportEquipmentWithoutSerialNumberModule {}
