import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportFilteredFieldsRoutingModule } from '@feature/components/reports/report-filtered-fields/report-filtered-fields-routing.module';
import { ReportFilteredFieldsService } from '@feature/components/reports/report-filtered-fields/report-filtered-fields.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ReportFilteredFieldsRoutingModule],
  providers: [ReportFilteredFieldsService],
})
export class ReportFilteredFieldsModule {}
