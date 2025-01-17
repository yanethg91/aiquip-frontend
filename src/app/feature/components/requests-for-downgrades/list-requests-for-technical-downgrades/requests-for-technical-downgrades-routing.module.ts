import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'list',
    loadChildren: () =>
      import('./list/list-requests-for-technical-downgrades.module').then(
        (m) => m.ListRequestsForTechnicalDowngradesModule,
      ),
  },
  { path: '', redirectTo: 'list', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RequestsForTechnicalDowngradesRoutingModule {}
