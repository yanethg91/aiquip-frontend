import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { FlexLayoutModule } from '@angular/flex-layout';
import { TitleComponent } from '@shared/components/title/title.component';
import { BalanceIndicatorsService } from './balance-indicators.service';
import {
  IBalanceIndicators,
  IBalanceModel2Fila,
  IMechanizationUebSummary,
} from './balance-indicators.service';

/**
 * RF-BAL-04/07/08/09/10/14: tablero de indicadores del balance anual.
 * Una sola página con selector de año + botón Calcular que carga:
 *  (a) filas 1-33 del Modelo 2 (base/plan/diferencia/relación/fórmula),
 *  (b) totales del Modelo 1 del parque C8-C23 con edades C19-C22,
 *  (c) validaciones cruzadas V1-V4 entre ambos modelos,
 *  (d) consolidación de mecanización por UEB (filas 32-33).
 */
@Component({
  selector: 'ai-balance-indicators',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
  ],
  templateUrl: './balance-indicators.component.html',
  styleUrls: ['./balance-indicators.component.scss'],
})
export class BalanceIndicatorsComponent {
  year = String(new Date().getFullYear());
  loading = false;
  hasError = false;

  model1: IBalanceIndicators['balanceModel1Totals'] | null = null;
  model2: IBalanceIndicators['balanceModel2Projection'] | null = null;
  validations: IBalanceIndicators['balanceCrossValidations'] | null = null;
  consolidated: IBalanceIndicators['mechanizationConsolidated'] | null = null;

  constructor(private service: BalanceIndicatorsService) {}

  /** Avisos combinados de ambos modelos para el panel de chips. */
  get avisos(): string[] {
    const avisos = [
      ...(this.model1?.avisos ?? []),
      ...(this.model2?.avisos ?? []),
    ];
    return Array.from(new Set(avisos));
  }

  calcular(): void {
    if (!/^\d{4}$/.test(this.year)) return;
    this.loading = true;
    this.hasError = false;
    this.service.indicators(this.year).subscribe({
      next: (data) => {
        this.model1 = data.balanceModel1Totals;
        this.model2 = data.balanceModel2Projection;
        this.validations = data.balanceCrossValidations;
        this.consolidated = data.mechanizationConsolidated;
        this.loading = false;
      },
      error: () => {
        this.model1 = null;
        this.model2 = null;
        this.validations = null;
        this.consolidated = null;
        this.loading = false;
        this.hasError = true;
      },
    });
  }

  /** Fila destacada del Modelo 2: MB (fila 9) y disponibilidad técnica. */
  filaDestacada(fila: IBalanceModel2Fila): boolean {
    return fila.numero === 9 || /disponibilidad/i.test(fila.indicador ?? '');
  }

  /** Formatea un número (formato es, hasta 2 decimales); nulo → '—'. */
  fmt(v: number | null | undefined): string {
    if (v === null || v === undefined || isNaN(v)) return '—';
    return new Intl.NumberFormat('es', { maximumFractionDigits: 2 }).format(v);
  }

  /** Formatea un porcentaje (0..100) con 2 decimales; nulo → '—'. */
  fmtPct(v: number | null | undefined): string {
    return v === null || v === undefined || isNaN(v) ? '—' : this.fmt(v) + ' %';
  }

  /** Grado de mecanización de una UEB (0..1) expresado en %. */
  gradoUeb(ueb: IMechanizationUebSummary): string {
    return this.fmtPct(ueb.gradoMecanizacionPct);
  }
}
