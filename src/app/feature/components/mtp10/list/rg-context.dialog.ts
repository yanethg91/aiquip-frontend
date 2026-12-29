import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Mtp10Service } from '../mtp10.service';

/**
 * RF-MNT-12/13: dialogo con el contexto RG de un aviso MTP-10 —
 * RG previas del equipo, acumulado del semestre y validacion de 30 dias.
 */
@Component({
  selector: 'ai-rg-context-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  providers: [Mtp10Service],
  template: `
    <h2 mat-dialog-title>Contexto RG del aviso</h2>
    <div mat-dialog-content>
      <div *ngIf="loading; else loaded">Cargando contexto RG…</div>
      <ng-template #loaded>
        <div *ngIf="error" style="color: #b00020">{{ error }}</div>
        <div *ngIf="!error">
          <p><strong>Equipo:</strong> {{ ctx?.sigla || '(sin sigla)' }}</p>
          <p>
            <strong>RG acumuladas del semestre:</strong>
            {{ ctx?.rgAcumuladoSemestre }}
          </p>
          <p><strong>Fecha última RG:</strong> {{ ctx?.fechaUltimaRG || '—' }}</p>
          <p>
            <strong>Antelación del aviso:</strong>
            {{ ctx?.diasAntelacion ?? '—' }} días
            <span *ngIf="ctx?.validacion30Dias === true" style="color: #2e7d32">
              ✔ cumple RF-MNT-12 (mínimo 30 días)
            </span>
            <span
              *ngIf="ctx?.validacion30Dias === false"
              style="color: #b00020"
            >
              ✖ incumple RF-MNT-12 (mínimo 30 días)
            </span>
          </p>
          <p><em>{{ ctx?.mensajeValidacion }}</em></p>
          <h4>RG previas (MTP-9)</h4>
          <table style="width: 100%">
            <thead>
              <tr>
                <th style="text-align: left">Fecha</th>
                <th style="text-align: left">Descripción</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let rg of ctx?.rgPrevias">
                <td>{{ rg.fecha }}</td>
                <td>{{ rg.descripcion }}</td>
              </tr>
              <tr *ngIf="!(ctx?.rgPrevias?.length)">
                <td colspan="2">Sin RG previas registradas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ng-template>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-raised-button mat-dialog-close color="primary">Cerrar</button>
    </div>
  `,
})
export class RgContextDialog {
  ctx: any = null;
  loading = true;
  error: string | null = null;

  constructor(
    private service: Mtp10Service,
    @Inject(MAT_DIALOG_DATA) public data: { mtp10Id: string | number },
  ) {
    this.service.rgContext(this.data.mtp10Id).subscribe({
      next: (ctx) => {
        this.ctx = ctx;
        this.loading = false;
      },
      error: (e) => {
        this.error = e?.message ?? 'Error al cargar el contexto RG';
        this.loading = false;
      },
    });
  }
}
