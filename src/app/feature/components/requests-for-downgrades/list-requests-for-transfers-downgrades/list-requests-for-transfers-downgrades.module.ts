import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListRequestsForTransfersDowngradesRoutingModule } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/list-requests-for-transfers-downgrades-routing.module';
import { RequestsForTransfersDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ListRequestsForTransfersDowngradesRoutingModule],
  providers: [RequestsForTransfersDowngradesService],
})
export class ListRequestsForTransfersDowngradesModule {}
