import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InventaryEquipmentRoutingModule } from './inventary-equipment-routing.module';
import { InventaryEquipmentService } from './inventary-equipment.service';
import { LegalPersonService } from '@shared/services/legalPerson.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, InventaryEquipmentRoutingModule],
  providers: [InventaryEquipmentService, LegalPersonService],
})
export class InventaryEquipmentModule {}
