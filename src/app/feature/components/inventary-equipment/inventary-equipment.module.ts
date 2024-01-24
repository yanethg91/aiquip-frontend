import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InventaryEquipmentRoutingModule } from './inventary-equipment-routing.module';
import { InventaryEquipmentService } from './inventary-equipment.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, InventaryEquipmentRoutingModule],
  providers: [InventaryEquipmentService],
})
export class InventaryEquipmentModule {}
