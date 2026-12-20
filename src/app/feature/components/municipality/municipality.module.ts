import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { municipalityRoutingModule } from './municipality-routing.module';
import { MunicipalityService } from './municipality.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, municipalityRoutingModule],
  providers: [MunicipalityService],
})
export class MunicipalityModule {}
