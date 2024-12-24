import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListRequestsForTransfersDowngradesComponent } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/list/list-requests-for-transfers-downgrades.component';

const routes: Routes = [
  { path: '', component: ListRequestsForTransfersDowngradesComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListRequestsForTransfersDowngradesRoutingModule {}
