import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { structureRoutingModule } from './structure-routing.module';
import { StructureService } from './structure.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, structureRoutingModule],
  providers: [StructureService],
})
export class StructureModule {}
