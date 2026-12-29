import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { TitleComponent } from '@shared/components/title/title.component';
import { ISieCReport } from './sie-c-workshops.service';
import { SieCWorkshopsService } from './sie-c-workshops.service';

/**
 * RF-REP-12: estadística de talleres por categoría B/BC/C del informe
 * estatal SIE-C (cuadros semestrales) con exportación Excel/PDF.
 */
@Component({
  selector: 'ai-sie-c-workshops',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatFormFieldModule,
    TitleComponent,
  ],
  templateUrl: './sie-c-workshops.component.html',
  styleUrls: ['./sie-c-workshops.component.scss'],
})
export class SieCWorkshopsComponent implements OnInit {
  year = String(new Date().getFullYear());
  semestre = 1;
  report: ISieCReport | null = null;
  loading = false;
  exporting: 'pdf' | 'xls' | null = null;
  entityName = '';

  globalFormInputsMessage = GlobalFormInputsMessage;

  constructor(
    private service: SieCWorkshopsService,
    private snackBarService: SnackBarService,
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    if (!/^\d{4}$/.test(this.year) || ![1, 2].includes(this.semestre)) return;
    this.loading = true;
    this.service.report(this.year, this.semestre).subscribe({
      next: (rep) => {
        this.report = rep;
        this.loading = false;
      },
      error: () => {
        this.report = null;
        this.loading = false;
        this.snackBarService?.openSnackBar('Error al cargar el informe SIE-C', 'error');
      },
    });
  }

  export(kind: 'pdf' | 'xls'): void {
    if (!/^\d{4}$/.test(this.year)) return;
    this.exporting = kind;
    this.service.export(this.year, this.semestre, this.entityName).subscribe({
      next: (res) => {
        if (kind === 'pdf' && res?.pdf) {
          this.service.download(res.pdf, `SIE-C_Talleres_${this.year}_S${this.semestre}.pdf`, 'application/pdf');
        } else if (kind === 'xls' && res?.xls) {
          this.service.download(
            res.xls,
            `SIE-C_Talleres_${this.year}_S${this.semestre}.xlsx`,
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          );
        } else {
          this.snackBarService?.openSnackBar('No se generó el archivo', 'error');
        }
        this.exporting = null;
      },
      error: () => {
        this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
        this.exporting = null;
      },
    });
  }
}
