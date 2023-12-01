import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EquipmentRoutingModule } from './equipment-routing.module';
import { EquipmentService } from './equipment.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, EquipmentRoutingModule],
  providers: [EquipmentService],
})
export class EquipmentModule {}
