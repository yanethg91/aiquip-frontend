import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DigitalExpedienteRoutingModule } from './digital-expediente-routing.module';
import { DigitalExpedienteService } from './digital-expediente.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, DigitalExpedienteRoutingModule, ApolloModule, HttpClientModule],
  providers: [DigitalExpedienteService],
})
export class DigitalExpedienteModule {}
