import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { MatCardModule } from '@angular/material/card';
import { TitleComponent } from '@shared/components/title/title.component';
import { ListTechnicalRoutingModule } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list-technical/list-technical-routing.module';
import { ListTechnicalComponent } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list-technical/list-technical.component';

@NgModule({
  declarations: [ListTechnicalComponent],
  imports: [
    CommonModule,
    ListTechnicalRoutingModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    DataGridModule,
    MatCardModule,
    TitleComponent,
  ],
  exports: [ListTechnicalComponent],
})
export class ListTechnicalModule {}
