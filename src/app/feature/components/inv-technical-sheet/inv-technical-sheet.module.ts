import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvTechnicalSheetRoutingModule } from './inv-technical-sheet-routing.module';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, InvTechnicalSheetRoutingModule, ApolloModule, HttpClientModule],
  providers: [InvTechnicalSheetService],
})
export class InvTechnicalSheetModule {}
