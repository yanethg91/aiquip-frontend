import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApprovedTechnicalTransfersDowngradesRoutingModule } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/approved-technical-transfers-downgrades-routing.module';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { MatCardModule } from '@angular/material/card';
import { TitleComponent } from '@shared/components/title/title.component';
import { ListApprovedTechnicalTransfersDowngradesComponent } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list/list-approved-technical-transfers-downgrades.component';

@NgModule({
  declarations: [ListApprovedTechnicalTransfersDowngradesComponent],
  imports: [
    CommonModule,
    ApprovedTechnicalTransfersDowngradesRoutingModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    DataGridModule,
    MatCardModule,
    TitleComponent,
  ],
  exports: [ListApprovedTechnicalTransfersDowngradesComponent],
})
export class ApprovedTechnicalTransfersDowngradesModule {}
