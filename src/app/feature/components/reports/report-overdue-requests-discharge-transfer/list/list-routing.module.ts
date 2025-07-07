import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from '@feature/components/reports/report-overdue-requests-discharge-transfer/list/list.component';
import { NgModule } from '@angular/core';

const routes: Routes = [{ path: '', component: ListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ListRoutingModule {}
