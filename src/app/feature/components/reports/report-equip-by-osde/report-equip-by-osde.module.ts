import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportEquipByOsdeRoutingModule } from './report-equip-by-osde-routing.module';
import { ReportEquipByOsdeService } from './report-equip-by-osde.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportEquipByOsdeRoutingModule],
  providers: [ReportEquipByOsdeService],
})
export class ReportEquipByOsdeModule {}
