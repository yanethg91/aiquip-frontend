import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportEquipmentWithRepeatedInventoryNumberService } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number-service';
import { ReportEquipmentsWithRepeatedInventoryNumberRoutingModule } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number-routing.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReportEquipmentsWithRepeatedInventoryNumberRoutingModule,
  ],
  providers: [ReportEquipmentWithRepeatedInventoryNumberService],
})
export class ReportEquipmentWithRepeatedInventoryNumberModule {}
