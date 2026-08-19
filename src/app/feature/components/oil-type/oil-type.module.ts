import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OilTypeRoutingModule } from './oil-type-routing.module';
import { OilTypeService } from './oil-type.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, OilTypeRoutingModule],
  providers: [OilTypeService],
})
export class OilTypeModule {}
