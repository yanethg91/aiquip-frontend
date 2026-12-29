import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TitleComponent } from '@shared/components/title/title.component';
import { ReportsExtraService } from './reports-extra.service';
import {
  IConsolidadoJerarquico,
  IForm126241Trimestral,
  IForm126254Acumulada,
  ILegalPersonLite,
} from './reports-extra.interfaces';

/**
 * Consolidados y formularios 126 (v3):
 *  - RF-INF-13: consolidación jerárquica de reportes por entidad legal.
 *  - RF-EXP-23: cálculo trimestral del formulario 126-241.
 *  - RF-EXP-24: acumulada anual del formulario 126-254.
 */
@Component({
  selector: 'ai-consolidados-126-report',
  templateUrl: './consolidados-126.component.html',
  styleUrls: ['./reports-extra.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    TitleComponent,
  ],
})
export class Consolidados126Component implements OnInit {
  personas: ILegalPersonLite[] = [];
  seleccionadas: string[] = [];
  includeChildrens = true;

  year: string = String(new Date().getFullYear());
  trimestre: '1' | '2' | '3' | '4' = '1';

  jerarquico: IConsolidadoJerarquico | null = null;
  f126241: IForm126241Trimestral | null = null;
  f126254: IForm126254Acumulada | null = null;
  loading = false;
  error: string | null = null;

  constructor(private service: ReportsExtraService) {}

  ngOnInit(): void {
    this.service.personasLite().subscribe({
      next: (p) => (this.personas = p ?? []),
      error: () => (this.personas = []),
    });
  }

  consultar(): void {
    this.error = null;
    if (!this.year) {
      this.error = 'Indique un año válido';
      return;
    }
    if (!this.seleccionadas.length) {
      this.error = 'Seleccione al menos una entidad para el consolidado jerárquico';
      return;
    }
    this.loading = true;
    this.service.consolidadoJerarquico(this.seleccionadas, this.includeChildrens).subscribe({
      next: (j) => (this.jerarquico = j),
      error: () => (this.jerarquico = null),
    });
    this.service.form126241Trimestral(this.year, Number(this.trimestre)).subscribe({
      next: (f) => (this.f126241 = f),
      error: () => (this.f126241 = null),
    });
    this.service.form126254AcumuladaAnual(this.year).subscribe({
      next: (f) => {
        this.f126254 = f;
        this.loading = false;
      },
      error: () => {
        this.f126254 = null;
        this.loading = false;
        this.error = 'No se pudo consultar los consolidados del período';
      },
    });
  }
}
