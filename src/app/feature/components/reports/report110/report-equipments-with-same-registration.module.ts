import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportEquipmentsWithSameRegistrationRoutingModule } from './report-equipments-with-same-registration-routing.module';
import { ReportEquipmentsWithSameRegistrationService } from './report-equipments-with-same-registration.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportEquipmentsWithSameRegistrationRoutingModule],
  providers: [ReportEquipmentsWithSameRegistrationService],
})
export class ReportEquipmentsWithSameRegistrationModule {}
