import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoefficientRoutingModule } from './coefficient-routing.module';
import { CoefficientService } from './coefficient.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, CoefficientRoutingModule],
  providers: [CoefficientService],
})
export class CoefficientModule {}
