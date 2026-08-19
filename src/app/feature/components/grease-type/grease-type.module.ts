import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GreaseTypeRoutingModule } from './grease-type-routing.module';
import { GreaseTypeService } from './grease-type.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, GreaseTypeRoutingModule],
  providers: [GreaseTypeService],
})
export class GreaseTypeModule {}
