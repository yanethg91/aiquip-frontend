import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportOverdueRequestsDischargeTransferRoutingModule } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer-routing.module';
import { ReportOverdueRequestsDischargeTransferService } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportOverdueRequestsDischargeTransferRoutingModule],
  providers: [ReportOverdueRequestsDischargeTransferService],
})
export class ReportOverdueRequestsDischargeTransferModule {}
