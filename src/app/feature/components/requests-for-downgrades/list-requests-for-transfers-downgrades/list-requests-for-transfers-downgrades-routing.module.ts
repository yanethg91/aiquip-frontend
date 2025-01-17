import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'list',
    loadChildren: () =>
      import(
        '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/list/list-requests-for-transfers-downgrades.module'
      ).then((m) => m.ListRequestsForTransfersDowngradesModule),
  },
  { path: '', redirectTo: 'list', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListRequestsForTransfersDowngradesRoutingModule {}
