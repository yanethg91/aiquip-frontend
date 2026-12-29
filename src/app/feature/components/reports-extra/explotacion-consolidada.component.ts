import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TitleComponent } from '@shared/components/title/title.component';
import { ReportsExtraService } from './reports-extra.service';
import {
  IAlertaExplotacion,
  IConsolidacionExplotacion,
  IPermanenciaTaller,
  IProduccionC33AcumuladaResumen,
  IProduccionPorObra,
} from './reports-extra.interfaces';

/**
 * Reportes de explotación consolidada (v3):
 *  - RF-EXP-28: consolidación por brigada/UEB/OSDE.
 *  - RF-EXP-27: alertas de explotación.
 *  - RF-EXP-09: producción C-33 acumulada del mes.
 *  - RF-EXP-13: producción C-32A por obra.
 *  - RF-EXP-10: permanencia en taller.
 */
@Component({
  selector: 'ai-explotacion-consolidada-report',
  templateUrl: './explotacion-consolidada.component.html',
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
export class ExplotacionConsolidadaComponent {
  year: string = String(new Date().getFullYear());
  month = '';
  nivel = 'brigada';
  semestre: '1' | '2' | '' = '';
  brigade = '';
  sigla = '';

  consolidacion: IConsolidacionExplotacion | null = null;
  alertas: IAlertaExplotacion[] = [];
  c33: IProduccionC33AcumuladaResumen | null = null;
  porObra: IProduccionPorObra[] = [];
  permanencia: IPermanenciaTaller[] = [];
  loading = false;
  error: string | null = null;

  constructor(private service: ReportsExtraService) {}

  get alertasCriticas(): number {
    return this.alertas.filter((a) => (a.severidad || '').toLowerCase() === 'critica' || (a.severidad || '').toLowerCase() === 'crítica').length;
  }

  consultar(): void {
    if (!this.year) {
      this.error = 'Indique un año válido';
      return;
    }
    this.loading = true;
    this.error = null;
    const month = this.month?.trim();
    const semestre = this.semestre ? Number(this.semestre) : undefined;
    this.service.consolidacionExplotacion(this.year, this.nivel, month).subscribe({
      next: (c) => (this.consolidacion = c),
      error: () => (this.consolidacion = null),
    });
    this.service.alertasExplotacion(this.year, semestre).subscribe({
      next: (a) => (this.alertas = a ?? []),
      error: () => (this.alertas = []),
    });
    this.service.produccionC33Acumulada(this.year, month, this.brigade?.trim()).subscribe({
      next: (r) => (this.c33 = r),
      error: () => (this.c33 = null),
    });
    this.service.produccionC32APorObra(this.year, month).subscribe({
      next: (p) => (this.porObra = p ?? []),
      error: () => (this.porObra = []),
    });
    this.service.permanenciaTaller(this.year, this.sigla?.trim()).subscribe({
      next: (p) => {
        this.permanencia = p ?? [];
        this.loading = false;
      },
      error: () => {
        this.permanencia = [];
        this.loading = false;
        this.error = 'No se pudo consultar los reportes del período';
      },
    });
  }
}
