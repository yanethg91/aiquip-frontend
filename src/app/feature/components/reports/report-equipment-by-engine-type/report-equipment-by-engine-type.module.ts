import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReportEquipmentByEngineTypeRoutingModule
} from "@feature/components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type-routing.module";
import {
  ReportEquipmentByEngineTypeService
} from "@feature/components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.service";

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportEquipmentByEngineTypeRoutingModule],
  providers: [ReportEquipmentByEngineTypeService],
})
export class ReportEquipmentByEngineTypeModule {}
