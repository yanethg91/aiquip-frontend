import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestsForTechnicalDowngradesRoutingModule } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades-routing.module';
import { RequestsForTechnicalDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.service';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, RequestsForTechnicalDowngradesRoutingModule],
  providers: [InventaryEquipmentService, RequestsForTechnicalDowngradesService],
})
export class RequestsForTechnicalDowngradesModule {}
