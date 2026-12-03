import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InsumoRoutingModule } from './insumo-routing.module';
import { InsumoService } from './insumo.service';
import { FuelModule } from '@feature/components/fuel/fuel.module';
import { OilModule } from '@feature/components/oil/oil.module';
import { GreaseModule } from '@feature/components/grease/grease.module';

@NgModule({
  declarations: [],
  imports: [CommonModule, InsumoRoutingModule, FuelModule, OilModule, GreaseModule],
  providers: [InsumoService],
})
export class InsumoModule {}