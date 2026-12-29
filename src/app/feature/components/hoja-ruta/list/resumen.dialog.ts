import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { HojaRutaService } from '../hoja-ruta.service';
import { IHojaRutaResumen } from '../interfaces/hoja-ruta.interface';

/**
 * RF-EXP-11: resumen de la Hoja de Ruta con los cuadros I-IV:
 *  - Cuadro I: trabajo del vehículo (viajes y producción).
 *  - Cuadro II: tiempos de la jornada.
 *  - Cuadro III: km recorridos y distancia de tiro.
 *  - Cuadro IV: índices (toneladas-km, km/ton por viaje y uso de jornada).
 */
@Component({
  selector: 'ai-hoja-ruta-resumen-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatButtonModule, MatIconModule],
  providers: [HojaRutaService],
  template: `
    <h2 mat-dialog-title>Resumen — Cuadros I-IV (RF-EXP-11)</h2>
    <div mat-dialog-content>
      <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
        <label>Año:
          <input [(ngModel)]="year" type="number" min="2000" max="2100" style="width:90px" />
        </label>
        <label>Mes (1-12, vacío = todo el año):
          <input [(ngModel)]="month" type="text" style="width:60px" />
        </label>
        <label>UEB (opcional):
          <input [(ngModel)]="entityCode" type="text" style="width:120px" />
        </label>
        <button mat-raised-button color="primary" (click)="calcular()" [disabled]="loading">
          {{ loading ? 'Calculando…' : 'Calcular' }}
        </button>
      </div>

      <div *ngIf="error" style="color:#b00020; margin-top:8px">{{ error }}</div>

      <ng-container *ngIf="resumen">
        <p style="margin:10px 0 4px">
          <strong>Período:</strong> {{ resumen.year }}<span *ngIf="resumen.month"> · mes {{ resumen.month }}</span>
          <span *ngIf="resumen.entityCode"> · UEB {{ resumen.entityCode }}</span>
          — {{ resumen.hojas }} hoja(s), {{ resumen.filas }} fila(s)
        </p>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px">
          <div>
            <h4>Cuadro I — Trabajo del vehículo</h4>
            <table style="width:100%">
              <tbody>
                <tr><td>Viajes totales</td><td style="text-align:right">{{ resumen.cuadroI.viajesTotal }}</td></tr>
                <tr><td>Producción total (t)</td><td style="text-align:right">{{ resumen.cuadroI.produccionTotal }}</td></tr>
                <tr><td>Producción / capacidad (%)</td><td style="text-align:right">{{ resumen.cuadroI.produccionPorCapacidad ?? '—' }}</td></tr>
                <tr><td>Filas procesadas</td><td style="text-align:right">{{ resumen.cuadroI.filas }}</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4>Cuadro II — Tiempos de la jornada (h)</h4>
            <table style="width:100%">
              <tbody>
                <tr><td>Horas de producción</td><td style="text-align:right">{{ resumen.cuadroII.horasProduccion }}</td></tr>
                <tr><td>Tiempo estacionado</td><td style="text-align:right">{{ resumen.cuadroII.tiempoEstacionado }}</td></tr>
                <tr><td>Tiempo de movimiento</td><td style="text-align:right">{{ resumen.cuadroII.tiempoMovimiento }}</td></tr>
                <tr><td>Tiempo de limpieza</td><td style="text-align:right">{{ resumen.cuadroII.tiempoLimpieza }}</td></tr>
                <tr><td><strong>Tiempo total</strong></td><td style="text-align:right"><strong>{{ resumen.cuadroII.tiempoTotal }}</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4>Cuadro III — Km y distancia de tiro</h4>
            <table style="width:100%">
              <tbody>
                <tr><td>Km recorridos</td><td style="text-align:right">{{ resumen.cuadroIII.kmRecorridos }}</td></tr>
                <tr><td>Distancia de tiro promedio (km)</td><td style="text-align:right">{{ resumen.cuadroIII.distTiroPromedio ?? '—' }}</td></tr>
                <tr><td>Km por hora productiva</td><td style="text-align:right">{{ resumen.cuadroIII.kmPorHoraProductiva ?? '—' }}</td></tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4>Cuadro IV — Índices</h4>
            <table style="width:100%">
              <tbody>
                <tr><td>Toneladas-km</td><td style="text-align:right">{{ resumen.cuadroIV.toneladasKm }}</td></tr>
                <tr><td>Km por viaje</td><td style="text-align:right">{{ resumen.cuadroIV.kmPorViaje ?? '—' }}</td></tr>
                <tr><td>Toneladas por viaje</td><td style="text-align:right">{{ resumen.cuadroIV.tonPorViaje ?? '—' }}</td></tr>
                <tr><td>Uso de la jornada (%)</td><td style="text-align:right">{{ resumen.cuadroIV.usoJornada ?? '—' }}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </ng-container>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-raised-button mat-dialog-close color="primary">Cerrar</button>
    </div>
  `,
})
export class ResumenDialog {
  year: string = String(new Date().getFullYear());
  month = '';
  entityCode = '';
  resumen: IHojaRutaResumen | null = null;
  loading = false;
  error: string | null = null;

  constructor(private service: HojaRutaService) {}

  calcular(): void {
    if (!this.year || Number(this.year) < 2000) {
      this.error = 'Indique un año válido';
      return;
    }
    this.loading = true;
    this.error = null;
    this.service.hojaRutaResumen(this.year, this.month?.trim(), this.entityCode?.trim()).subscribe({
      next: (res) => {
        this.resumen = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo calcular el resumen (verifique el período)';
        this.loading = false;
      },
    });
  }
}
