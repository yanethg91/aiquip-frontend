import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TitleComponent } from '@shared/components/title/title.component';
import { ReportsExtraService } from './reports-extra.service';
import { IConsumoMarcaModeloResumen, IConversionLitros } from './reports-extra.interfaces';

/**
 * Reportes de consumo (v3):
 *  - RF-MNT-16: consumo mensual consolidado por marca-modelo.
 *  - RF-MNT-05: conversión de horas/km a litros.
 */
@Component({
  selector: 'ai-consumo-combustible-report',
  templateUrl: './consumo-combustible.component.html',
  styleUrls: ['./reports-extra.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    TitleComponent,
  ],
})
export class ConsumoCombustibleComponent {
  year: string = String(new Date().getFullYear());
  month = '';
  consumo: IConsumoMarcaModeloResumen | null = null;
  loading = false;
  error: string | null = null;

  // RF-MNT-05: calculadora de conversión
  horas: number | null = null;
  km: number | null = null;
  consumoPorHora: number | null = null;
  consumoPorKm: number | null = null;
  conversion: IConversionLitros | null = null;
  conversionError: string | null = null;

  constructor(private service: ReportsExtraService) {}

  get totalLitros(): number {
    return (this.consumo?.marcasModelos ?? []).reduce((s, m) => s + (m.litrosTotal || 0), 0);
  }

  consultarConsumo(): void {
    if (!this.year) {
      this.error = 'Indique un año válido';
      return;
    }
    this.loading = true;
    this.error = null;
    this.service.consumoPorMarcaModelo(this.year, this.month?.trim()).subscribe({
      next: (res) => {
        this.consumo = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo calcular el consumo por marca-modelo';
        this.loading = false;
      },
    });
  }

  calcularConversion(): void {
    this.conversionError = null;
    this.service.conversionLitros(this.horas, this.km, this.consumoPorHora, this.consumoPorKm).subscribe({
      next: (res) => (this.conversion = res),
      error: () => (this.conversionError = 'No se pudo calcular la conversión (verifique los datos)'),
    });
  }
}
