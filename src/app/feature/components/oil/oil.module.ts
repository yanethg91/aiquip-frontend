import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OilRoutingModule } from './oil-routing.module';
import { OilService } from './oil.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, OilRoutingModule],
  providers: [OilService],
})
export class OilModule {}