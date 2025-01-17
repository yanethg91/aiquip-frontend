import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { ListRequestsForTechnicalDowngradesComponent } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/list/list-requests-for-technical-downgrades.component';
import { ListRequestsForTechnicalDowngradesRoutingModule } from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/list/list-requests-for-technical-downgrades-routing.module';

@NgModule({
  declarations: [ListRequestsForTechnicalDowngradesComponent],
  imports: [
    CommonModule,
    ListRequestsForTechnicalDowngradesRoutingModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    DataGridModule,
    MatCardModule,
    TitleComponent,
  ],
  exports: [ListRequestsForTechnicalDowngradesComponent],
})
export class ListRequestsForTechnicalDowngradesModule {}
