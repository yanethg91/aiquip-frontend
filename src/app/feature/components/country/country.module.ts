import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { countryRoutingModule } from './country-routing.module';
import { CountryService } from './country.service';

@NgModule({
  declarations: [],
  imports: [CommonModule, countryRoutingModule],
  providers: [CountryService],
})
export class CountryModule {}
