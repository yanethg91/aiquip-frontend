import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TitleComponent } from '@shared/components/title/title.component';
import { InsumoService } from '../insumo.service';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { IInsumoPrice } from '../interfaces/insumo.interface';

@Component({
  selector: 'ai-price-history-dialog',
  templateUrl: './price-history-dialog.component.html',
  styleUrls: ['./price-history-dialog.component.scss'],
  standalone: true,
  providers: [InsumoService],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatTableModule,
    MatChipsModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    TitleComponent,
  ],
})
export class PriceHistoryDialogComponent implements OnInit {
  globalFormInputsMessage = GlobalFormInputsMessage;

  insumoId: string;
  description: string;

  prices: IInsumoPrice[] = [];
  loading = false;
  saving = false;
  displayedColumns: string[] = ['price', 'startDate', 'isCurrent', 'actions'];

  deletingId: string | null = null;

  /** Fecha de hoy en formato YYYY-MM-DD para el input type="date" */
  get today(): string {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  priceForm = new FormGroup({
    price: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(0),
    ]),
    startDate: new FormControl<string | null>(null, [Validators.required]),
  });

  constructor(
    private service: InsumoService,
    private snackBarService: SnackBarService,
    public dialogRef: MatDialogRef<PriceHistoryDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.insumoId = data?.insumoId;
    this.description = data?.description;
  }

  ngOnInit(): void {
    this.loadPrices();
    // Auto-setear fecha a hoy al inicializar
    this.priceForm.patchValue({ startDate: this.today });
  }

  loadPrices(): void {
    this.loading = true;
    this.service.getInsumoPrices(this.insumoId).subscribe({
      next: (prices) => {
        this.prices = prices ?? [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.CREATE_ERROR,
          'error',
        );
      },
    });
  }

  addPrice(): void {
    if (this.priceForm.invalid) return;

    const { price, startDate } = this.priceForm.value;
    if (!price || !startDate) return;

    this.saving = true;
    this.service.addPrice({
      insumoId: this.insumoId,
      price,
      startDate,
    }).subscribe({
      next: () => {
        this.saving = false;
        this.priceForm.reset({ startDate: this.today });
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.CREATE_SUCCESSFUL,
        );
        this.loadPrices();
        // Emitir evento para que el padre actualice la lista
        this.dialogRef.afterClosed().subscribe(() => {});
      },
      error: () => {
        this.saving = false;
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.CREATE_ERROR,
          'error',
          );
      },
    });
  }

  removePrice(price: IInsumoPrice): void {
    if (price.isCurrent) return;

    this.deletingId = price.id;
    this.service.removePrice(price.id).subscribe({
      next: () => {
        this.deletingId = null;
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.DELETE_SUCCESSFUL,
        );
        this.loadPrices();
      },
      error: () => {
        this.deletingId = null;
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.DELETE_ERROR,
          'error',
        );
      },
    });
  }

  formatDate(dateStr: string | undefined): string {
    return dateStr ?? '-';
  }

  close(): void {
    this.dialogRef.close(true); // Cerrar con true para indicar que hubo cambios
  }
}
