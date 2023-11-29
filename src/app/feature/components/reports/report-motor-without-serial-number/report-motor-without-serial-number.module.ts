import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportMotorWithoutSerialNumberRoutingModule } from './report-motor-without-serial-number-routing.module';
import { ReportMotorWithoutSerialNumberService } from './report-motor-without-serial-numberservice';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportMotorWithoutSerialNumberRoutingModule],
  providers: [ReportMotorWithoutSerialNumberService],
})
export class ReportMotorWithoutSerialNumberModule {}
