import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HojaRutaRoutingModule } from './hoja-ruta-routing.module';
import { HojaRutaService } from './hoja-ruta.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, HojaRutaRoutingModule],
  providers: [HojaRutaService],
})
export class HojaRutaModule {}
