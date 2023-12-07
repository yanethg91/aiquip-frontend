import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ListRequestsForTransfersDowngradesRoutingModule } from './list-requests-for-transfers-downgrades-routing.module';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ListRequestsForTransfersDowngradesRoutingModule],
  providers: [RequestsForTransfersDowngradesService],
})
export class ListRequestsForTransfersDowngradesModule {}
