import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportUnregisteredEquipmentRoutingModule } from './report-unregistered-equipment-routing.module';
import { ReportUnregisteredEquipmentService } from './report-unregistered-equipment.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportUnregisteredEquipmentRoutingModule],
  providers: [ReportUnregisteredEquipmentService],
})
export class ReportUnregisteredEquipmentModule {}
