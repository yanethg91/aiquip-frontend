import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListRequestsForTechnicalDowngradesComponent } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/list/list-requests-for-technical-downgrades.component';

const routes: Routes = [
  { path: '', component: ListRequestsForTechnicalDowngradesComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListRequestsForTechnicalDowngradesRoutingModule {}
