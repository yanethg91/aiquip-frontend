import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { UnsubscribeTechRequestsListComponent } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/list/unsubscribe-tech-requests-list.component';
import { UnsubscribeTechRequestsListRoutingModule } from '@feature/components/unsubscribes-requests/unsubscribes-tech-requests/list/unsubscribe-tech-requests-list-routing.module';

@NgModule({
  declarations: [UnsubscribeTechRequestsListComponent],
  imports: [
    CommonModule,
    UnsubscribeTechRequestsListRoutingModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    DataGridModule,
    MatCardModule,
    TitleComponent,
  ],
  exports: [UnsubscribeTechRequestsListComponent],
})
export class UnsubscribeTechRequestsListModule {}
