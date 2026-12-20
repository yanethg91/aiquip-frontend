import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { provinceRoutingModule } from './province-routing.module';
import { ProvinceService } from './province.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, provinceRoutingModule],
  providers: [ProvinceService],
})
export class ProvinceModule {}
