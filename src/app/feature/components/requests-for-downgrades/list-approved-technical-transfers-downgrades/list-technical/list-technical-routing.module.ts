import { RouterModule, Routes } from '@angular/router';
import { ListTechnicalComponent } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list-technical/list-technical.component';
import { NgModule } from '@angular/core';

const routes: Routes = [{ path: '', component: ListTechnicalComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListTechnicalRoutingModule {}
