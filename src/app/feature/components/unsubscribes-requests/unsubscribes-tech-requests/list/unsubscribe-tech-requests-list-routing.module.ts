import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UnsubscribeTechRequestsListComponent } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/list/unsubscribe-tech-requests-list.component';

const routes: Routes = [
  { path: '', component: UnsubscribeTechRequestsListComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UnsubscribeTechRequestsListRoutingModule {}
