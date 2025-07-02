import { RouterModule, Routes } from '@angular/router';
import { ListApprovedTechnicalTransfersDowngradesComponent } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list/list-approved-technical-transfers-downgrades.component';
import { NgModule } from '@angular/core';

const routes: Routes = [
  { path: '', component: ListApprovedTechnicalTransfersDowngradesComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ApprovedTechnicalTransfersDowngradesRoutingModule {}
