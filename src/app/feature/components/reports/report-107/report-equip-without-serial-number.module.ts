import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportEquipWithoutSerialNumberRoutingModule } from './report-equip-without-serial-number-routing.module';
import { ReportEquipWithoutSerialNumberService } from './report-equip-without-serial-numberservice';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportEquipWithoutSerialNumberRoutingModule],
  providers: [ReportEquipWithoutSerialNumberService],
})
export class ReportEquipWithoutSerialNumberModule {}
