import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnsubscribeTechRequestsRoutingModule } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/unsubscribe-tech-requests-routing.module';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { UnsubscribeTechRequestsService } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/unsubscribe-tech-requests.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, UnsubscribeTechRequestsRoutingModule],
  providers: [InventaryEquipmentService, UnsubscribeTechRequestsService],
})
export class UnsubscribeTechRequestsModule {}
