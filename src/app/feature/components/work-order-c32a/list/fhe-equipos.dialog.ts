import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { WorkOrderC32AService } from '../work-order-c32a.service';

/**
 * RF-EXP-08: FHE del mes y acumulado del año por equipo, calculado en el
 * backend desde el C-34 (ftr/fhb y acumulados). Se abre desde el listado del
 * registro diario C-32A para complementar la desagregación de causales.
 */
@Component({
  selector: 'ai-fhe-equipos-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  providers: [WorkOrderC32AService],
  template: `
    <h2 mat-dialog-title>FHE por equipo (RF-EXP-08)</h2>
    <div mat-dialog-content>
      <div fxLayout="row" fxLayoutGap="12px" fxLayoutAlign="start end">
        <mat-form-field appearance="fill">
          <mat-label>Año</mat-label>
          <input matInput type="number" [(ngModel)]="year" (ngModelChange)="reload()" />
        </mat-form-field>
        <mat-form-field appearance="fill">
          <mat-label>Mes (opcional)</mat-label>
          <input matInput type="number" min="1" max="12" [(ngModel)]="month" (ngModelChange)="reload()" />
        </mat-form-field>
        <button mat-icon-button type="button" (click)="reload()" matTooltip="Recalcular">
          <mat-icon>refresh</mat-icon>
        </button>
      </div>

      <div *ngIf="loading; else loaded" fxLayoutAlign="center center">
        <mat-spinner diameter="36"></mat-spinner>
      </div>
      <ng-template #loaded>
        <div *ngIf="error" style="color: #b00020">{{ error }}</div>
        <div *ngIf="!error">
          <table style="width: 100%">
            <thead>
              <tr>
                <th style="text-align: left">Equipo</th>
                <th style="text-align: right">FTR mes</th>
                <th style="text-align: right">FHB mes</th>
                <th style="text-align: right">FHE mes</th>
                <th style="text-align: right">FTR acum.</th>
                <th style="text-align: right">FHB acum.</th>
                <th style="text-align: right">FHE acum.</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let r of rows">
                <td>{{ r.equipo }}</td>
                <td style="text-align: right">{{ r.ftrMes | number: '1.0-1' }}</td>
                <td style="text-align: right">{{ r.fhbMes | number: '1.0-1' }}</td>
                <td style="text-align: right">
                  {{ r.fheMes == null ? '—' : (r.fheMes | percent: '1.0-1') }}
                </td>
                <td style="text-align: right">{{ r.ftrAcumulado | number: '1.0-1' }}</td>
                <td style="text-align: right">{{ r.fhbAcumulado | number: '1.0-1' }}</td>
                <td style="text-align: right">
                  {{ r.fheAcumulado == null ? '—' : (r.fheAcumulado | percent: '1.0-1') }}
                </td>
              </tr>
              <tr *ngIf="rows.length === 0">
                <td colspan="7">Sin registros C-34 para el período consultado</td>
              </tr>
            </tbody>
          </table>
          <p style="font-size: 12px; color: #666">
            FHE = FTR / FHB del período. Los acumulados corresponden al año indicado.
          </p>
        </div>
      </ng-template>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-raised-button mat-dialog-close color="primary">Cerrar</button>
    </div>
  `,
})
export class FheEquiposDialog {
  year: number;
  month: number | null;
  rows: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private service: WorkOrderC32AService,
    @Inject(MAT_DIALOG_DATA) public data: { year?: number; month?: number },
  ) {
    this.year = this.data?.year ?? new Date().getFullYear();
    this.month = this.data?.month ?? null;
    this.reload();
  }

  reload(): void {
    this.loading = true;
    this.error = null;
    const mes = this.month != null && Number(this.month) >= 1 && Number(this.month) <= 12 ? String(this.month) : undefined;
    this.service.fheEquipos(String(this.year), mes).subscribe({
      next: (rows) => {
        this.rows = rows;
        this.loading = false;
      },
      error: (e) => {
        this.error = e?.message ?? 'Error al cargar el FHE por equipo';
        this.loading = false;
      },
    });
  }
}
