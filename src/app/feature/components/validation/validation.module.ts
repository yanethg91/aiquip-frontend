import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ValidationRoutingModule } from './validation-routing.module';
import { ValidationService } from './validation.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, ValidationRoutingModule],
  providers: [ValidationService],
})
export class BalanceValidationModule {}
