import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ListRequestsForTransfersDowngradesRoutingModule } from './list-requests-for-transfers-downgrades-routing.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';

import { DataGridModule } from 'src/app/shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { ListRequestsForTransfersDowngradesComponent } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/list/list-requests-for-transfers-downgrades.component';

@NgModule({
  declarations: [ListRequestsForTransfersDowngradesComponent],
  imports: [
    CommonModule,
    ListRequestsForTransfersDowngradesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatCardModule,
    DataGridModule,
    TitleComponent,
  ],
  exports: [ListRequestsForTransfersDowngradesComponent],
})
export class ListRequestsForTransfersDowngradesModule {}
