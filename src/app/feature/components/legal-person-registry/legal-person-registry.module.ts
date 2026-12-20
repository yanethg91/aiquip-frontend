import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LegalPersonRegistryRoutingModule } from './legal-person-registry-routing.module';
import { LegalPersonRegistryService } from './legal-person-registry.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, LegalPersonRegistryRoutingModule],
  providers: [LegalPersonRegistryService],
})
export class LegalPersonRegistryModule {}
