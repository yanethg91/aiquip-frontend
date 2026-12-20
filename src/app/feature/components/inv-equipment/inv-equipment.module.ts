import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvEquipmentRoutingModule } from './inv-equipment-routing.module';
import { InvEquipmentService } from './inv-equipment.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvEquipmentRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvEquipmentService],
})
export class InvEquipmentModule {}
