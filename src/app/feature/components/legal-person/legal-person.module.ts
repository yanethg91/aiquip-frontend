import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LegalPersonRoutingModule } from './legal-person-routing.module';
import { LegalPersonService } from './legal-person.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, LegalPersonRoutingModule],
  providers: [LegalPersonService],
})
export class LegalPersonModule {}
