import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NormalGridComponent } from './normal-grid.component';
import { SharedModule } from '@shared/shared.module';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CdkTableModule } from '@angular/cdk/table';
import { FlexModule } from '@angular/flex-layout';
@NgModule({
  declarations: [NormalGridComponent],
  imports: [
    MatFormFieldModule,
    MatTableModule,
    SharedModule,
    CdkTableModule,
    FlexModule,
    CommonModule,
  ],
  exports: [NormalGridComponent],
})
export class NormalGridModule {}
