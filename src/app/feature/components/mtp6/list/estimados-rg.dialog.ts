import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Mtp6Service } from '../mtp6.service';
import { IRgVencida } from '../interfaces/mtp6.interface';

/**
 * RF-MNT-18: estimados RG en el plan MTP-6 — fecha estimada de la próxima
 * Revisión General por equipo y su estado de vencimiento (semestre y año).
 */
@Component({
  selector: 'ai-estimados-rg-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatButtonModule, MatIconModule],
  providers: [Mtp6Service],
  template: `
    <h2 mat-dialog-title>Estimados RG (MNT-18) para el plan MTP-6</h2>
    <div mat-dialog-content>
      <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center">
        <label>Año:
          <input [(ngModel)]="year" type="number" min="2000" max="2100" style="width:90px" />
        </label>
        <label>Semestre:
          <select [(ngModel)]="semestre" style="padding:4px">
            <option [ngValue]="1">1 (enero-junio)</option>
            <option [ngValue]="2">2 (julio-diciembre)</option>
          </select>
        </label>
        <button mat-raised-button color="primary" (click)="consultar()" [disabled]="loading">
          {{ loading ? 'Consultando…' : 'Consultar' }}
        </button>
      </div>

      <div *ngIf="error" style="color:#b00020; margin-top:8px">{{ error }}</div>

      <ng-container *ngIf="consultado && !error">
        <p style="margin:10px 0 4px">
          {{ vencidasCount }} equipo(s) con RG vencida de {{ filas.length }} evaluado(s)
        </p>
        <div style="overflow-x:auto">
          <table style="width:100%; border-collapse:collapse" class="estimados-table">
            <thead>
              <tr>
                <th style="text-align:left">Equipo (sigla)</th>
                <th style="text-align:right">RG acumuladas</th>
                <th style="text-align:right">Objetivo</th>
                <th style="text-align:right">Índice (meses)</th>
                <th style="text-align:left">Última RG</th>
                <th style="text-align:left">Estimada próxima RG</th>
                <th style="text-align:left">Estado</th>
                <th style="text-align:left">Mensaje</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let f of filas">
                <td>{{ f.sigla }}</td>
                <td style="text-align:right">{{ f.rgAcumulado }}</td>
                <td style="text-align:right">{{ f.objetivo ?? '—' }}</td>
                <td style="text-align:right">{{ f.indiceMeses }}</td>
                <td>{{ f.fechaUltimaRG || '—' }}</td>
                <td>{{ f.fechaEstimadaProximaRG || '—' }}</td>
                <td>
                  <span *ngIf="f.vencida" style="color:#b00020; font-weight:600">VENCIDA</span>
                  <span *ngIf="!f.vencida" style="color:#2e7d32">Al día</span>
                </td>
                <td><em>{{ f.mensaje }}</em></td>
              </tr>
              <tr *ngIf="!filas.length">
                <td colspan="8">Sin equipos evaluados para el período</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ng-container>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-raised-button mat-dialog-close color="primary">Cerrar</button>
    </div>
  `,
  styles: [
    `
      .estimados-table th,
      .estimados-table td {
        padding: 4px 8px;
        font-size: 12px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.08);
      }
    `,
  ],
})
export class EstimadosRgDialog {
  year: string = String(new Date().getFullYear());
  semestre: 1 | 2 = 1;
  filas: IRgVencida[] = [];
  consultado = false;
  loading = false;
  error: string | null = null;

  constructor(private service: Mtp6Service) {}

  get vencidasCount(): number {
    return this.filas.filter((f) => f.vencida).length;
  }

  consultar(): void {
    if (!this.year || Number(this.year) < 2000) {
      this.error = 'Indique un año válido';
      return;
    }
    this.loading = true;
    this.error = null;
    this.service.rgVencidas(this.year, this.semestre).subscribe({
      next: (filas) => {
        this.filas = filas ?? [];
        this.consultado = true;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo consultar los estimados RG (verifique el período)';
        this.loading = false;
      },
    });
  }
}
