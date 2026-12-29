import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { FlexLayoutModule } from '@angular/flex-layout';
import { BalanceIndicatorsComponent } from './balance-indicators.component';
import { BalanceIndicatorsService } from './balance-indicators.service';
import { TitleComponent } from '@shared/components/title/title.component';

/**
 * RF-BAL-04/07/08/09/10/14: módulo de la pantalla "Indicadores del balance".
 * Componente standalone registrado con RouterModule.forChild inline
 * (mismo patrón que sie-c-workshops).
 */
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild([
      { path: '', component: BalanceIndicatorsComponent },
    ]),
    FlexLayoutModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatChipsModule,
    TitleComponent,
    BalanceIndicatorsComponent,
  ],
  providers: [BalanceIndicatorsService],
})
export class BalanceIndicatorsModule {}
