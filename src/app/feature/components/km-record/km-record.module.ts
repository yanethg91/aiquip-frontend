import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KmRecordRoutingModule } from './km-record-routing.module';
import { KmRecordService } from './km-record.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, KmRecordRoutingModule],
  providers: [KmRecordService],
})
export class KmRecordModule {}
