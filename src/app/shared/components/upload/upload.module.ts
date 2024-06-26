import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { UploadComponent } from './upload.component';
import { UploadService } from './upload.service';

@NgModule({
  declarations: [UploadComponent],
  imports: [CommonModule, MatIconModule],
  exports: [UploadComponent],
  providers: [UploadService],
})
export class UploadModule {}
