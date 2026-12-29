import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TitleComponent } from '@shared/components/title/title.component';
import { ReportsExtraService } from './reports-extra.service';
import { IDemandaPiezasResumen, IMtp8Atencion, IWorkOrderTiemposCostosResumen } from './reports-extra.interfaces';

/**
 * Reportes de repuestos y talleres (v3):
 *  - RF-REP-03: consolidación de la demanda de piezas del período.
 *  - RF-REP-02: gestión de la atención MTP-8 (existencia/compra/cierre).
 *  - RF-REP-10/11: tiempos y costos de las órdenes de trabajo.
 */
@Component({
  selector: 'ai-repuestos-talleres-report',
  templateUrl: './repuestos-talleres.component.html',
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
export class RepuestosTalleresComponent {
  year: string = String(new Date().getFullYear());
  month = '';
  demanda: IDemandaPiezasResumen | null = null;
  atencion: IMtp8Atencion | null = null;
  ot: IWorkOrderTiemposCostosResumen | null = null;
  loading = false;
  error: string | null = null;

  constructor(private service: ReportsExtraService) {}

  consultar(): void {
    if (!this.year) {
      this.error = 'Indique un año válido';
      return;
    }
    this.loading = true;
    this.error = null;
    const month = this.month?.trim();
    this.service.demandaPiezas(this.year, month).subscribe({
      next: (d) => (this.demanda = d),
      error: () => (this.demanda = null),
    });
    this.service.mtp8Atencion(this.year, month).subscribe({
      next: (a) => (this.atencion = a),
      error: () => (this.atencion = null),
    });
    this.service.workOrderTiemposCostos(this.year, month).subscribe({
      next: (o) => {
        this.ot = o;
        this.loading = false;
      },
      error: () => {
        this.ot = null;
        this.loading = false;
        this.error = 'No se pudo consultar los reportes del período';
      },
    });
  }
}
