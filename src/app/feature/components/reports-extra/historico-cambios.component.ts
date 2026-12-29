import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TitleComponent } from '@shared/components/title/title.component';
import { ReportsExtraService } from './reports-extra.service';
import { IAuditLog, IEquipoLite } from './reports-extra.interfaces';

/**
 * RF-INV-19: histórico dedicado de los cambios de situación / estado técnico
 * de cada equipo (traza consolidada desde la auditoría).
 */
@Component({
  selector: 'ai-historico-cambios-report',
  templateUrl: './historico-cambios.component.html',
  styleUrls: ['./reports-extra.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    TitleComponent,
  ],
})
export class HistoricoCambiosComponent implements OnInit {
  equipos: IEquipoLite[] = [];
  equipoId = '';
  historico: IAuditLog[] = [];
  loading = false;
  error: string | null = null;

  constructor(private service: ReportsExtraService) {}

  ngOnInit(): void {
    this.service.equiposLite().subscribe({
      next: (e) => (this.equipos = e ?? []),
      error: () => (this.equipos = []),
    });
  }

  consultar(): void {
    if (!this.equipoId) {
      this.error = 'Seleccione un equipo';
      return;
    }
    this.loading = true;
    this.error = null;
    this.service.historicoCambiosEquipo(this.equipoId).subscribe({
      next: (h) => {
        this.historico = h ?? [];
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo consultar el histórico del equipo';
        this.loading = false;
      },
    });
  }

  resumenValores(log: IAuditLog): string {
    const partes: string[] = [];
    if (log.oldValues) {
      const viejo = log.oldValues['currentSituationId'] ?? log.oldValues['technicalStateId'];
      if (viejo != null) partes.push(`antes: ${String(viejo)}`);
    }
    if (log.newValues) {
      const nuevo = log.newValues['currentSituationId'] ?? log.newValues['technicalStateId'];
      if (nuevo != null) partes.push(`después: ${String(nuevo)}`);
    }
    return partes.join(' → ') || '—';
  }
}
