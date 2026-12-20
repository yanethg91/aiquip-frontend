import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvComponentRoutingModule } from './inv-component-routing.module';
import { InvComponentService } from './inv-component.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvComponentRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvComponentService],
})
export class InvComponentModule {}
