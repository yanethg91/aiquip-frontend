import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  MatDialogRef,
  MAT_DIALOG_DATA,
  MatDialogModule,
} from '@angular/material/dialog';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TitleComponent } from '@shared/components/title/title.component';
import { InsumoService } from '../insumo.service';
import { SnackBarService } from 'src/app/core/components/snack-bar/snack-bar.service';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import {
  InsumoClassification,
  getInsumoClassificationLabel,
} from '../interfaces/insumo.interface';
import { IInsumoBatchCreate,IInsumoItemCreate} from '../interfaces/insumo-item-batch.interface';
import { forkJoin, map, catchError, toArray, take } from 'rxjs';
import { OilApplicationType } from '@feature/components/oil/interfaces/oil.interface';

export interface NomencladorItem {
  id: string;
  name: string;
}

// Mapea la clasificacion de aceite al valor del campo 'type' del backend
const OIL_TYPE_MAP: Record<string, string> = {
  [OilApplicationType.MOTOR]: 'MOTOR',
  [OilApplicationType.HYDRAULIC]: 'HYDRAULIC',
  [OilApplicationType.TRANSMISSION]: 'TRANSMISSION',
};

const OIL_TYPE_INSUMO_MAP: Record<string, InsumoClassification> = {
  [OilApplicationType.MOTOR]: InsumoClassification.ACEITE_MOTOR,
  [OilApplicationType.HYDRAULIC]: InsumoClassification.ACEITE_HIDRAULICO,
  [OilApplicationType.TRANSMISSION]: InsumoClassification.ACEITE_TRANSMISION,
};

@Component({
  selector: 'ai-select-nomenclator-dialog',
  templateUrl: './select-nomenclator-dialog.component.html',
  styleUrls: ['./select-nomenclator-dialog.component.scss'],
  standalone: true,
  providers: [InsumoService],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatStepperModule,
    MatTabsModule,
    MatTableModule,
    MatButtonModule,
    MatCheckboxModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatTooltipModule,
    TitleComponent,
  ],
})
export class SelectNomenclatorDialogComponent implements OnInit {
  globalFormInputsMessage = GlobalFormInputsMessage;
  getInsumoClassificationLabel = getInsumoClassificationLabel;

  @ViewChild('stepper') stepper!: MatStepper;

  // === PASO 1: Nomencladores ===
  selectedTab = 0;

  allFuels: NomencladorItem[] = [];
  allGreases: NomencladorItem[] = [];
  allOils: (NomencladorItem & { applicationType?: string })[] = [];

  selectedFuels = new Set<string>();
  selectedGreases = new Set<string>();
  selectedOils = new Set<string>();

  oilClassification = OilApplicationType.MOTOR;
  oilClassifications = [
    { value: OilApplicationType.MOTOR, label: 'Aceite de Motor' },
    {
      value: OilApplicationType.HYDRAULIC,
      label: 'Aceite Hidraulico',
    },
    {
      value: OilApplicationType.TRANSMISSION,
      label: 'Aceite de Transmision',
    },
  ];

  loading = false;

  // === PASO 2: Precios ===
  itemsToCreate: IInsumoItemCreate[] = [];
  displayedColumns: string[] = [
    'description',
    'classification',
    'price',
    'startDate',
  ];

  saving = false;

  /** Fecha de hoy en formato YYYY-MM-DD para el input type="date" */
  get today(): string {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  constructor(
    private service: InsumoService,
    private snackBarService: SnackBarService,
    public dialogRef: MatDialogRef<SelectNomenclatorDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.loadNomenclators();
  }

  // ========== FILTRO DE ACEITES ==========

  get filteredOils(): (NomencladorItem & { applicationType?: string })[] {
    const typeFilter = OIL_TYPE_MAP[this.oilClassification];
    if (!typeFilter) return this.allOils;
    return this.allOils.filter((o) => o.applicationType === typeFilter);
  }

  onOilClassificationChange(): void {
    const visibleIds = new Set(this.filteredOils.map((o) => o.id));
    this.selectedOils.forEach((id) => {
      if (!visibleIds.has(id)) this.selectedOils.delete(id);
    });
  }

  // ========== PASO 1: LOGICA DE SELECCION ==========

  private loadNomenclators(): void {
    this.loading = true;
    forkJoin({
      fuels: this.service.getFuels(),
      greases: this.service.getGreases(),
      oils: this.service.getOils(),
    }).subscribe({
      next: ({ fuels, greases, oils }) => {
        this.allFuels = (fuels?.items ?? []).map((f: any) => ({
          id: f.id,
          name: f.name,
        }));
        this.allGreases = (greases?.items ?? []).map((g: any) => ({
          id: g.id,
          name: g.name,
        }));
        this.allOils = (oils?.items ?? []).map((o: any) => ({
          id: o.id,
          name: o.name,
          applicationType: o.applicationType,
        }));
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

  get currentItems(): NomencladorItem[] {
    switch (this.selectedTab) {
      case 0:
        return this.allFuels;
      case 1:
        return this.allGreases;
      case 2:
        return this.filteredOils;
      default:
        return [];
    }
  }

  get currentSelection(): Set<string> {
    switch (this.selectedTab) {
      case 0:
        return this.selectedFuels;
      case 1:
        return this.selectedGreases;
      case 2:
        return this.selectedOils;
      default:
        return new Set();
    }
  }

  toggleItem(id: string): void {
    const sel = this.currentSelection;
    sel.has(id) ? sel.delete(id) : sel.add(id);
  }

  isSelected(id: string): boolean {
    return this.currentSelection.has(id);
  }

  selectAll(): void {
    this.currentItems.forEach((item) => this.currentSelection.add(item.id));
  }

  deselectAll(): void {
    this.currentSelection.clear();
  }

  get totalSelected(): number {
    return (
      this.selectedFuels.size +
      this.selectedGreases.size +
      this.selectedOils.size
    );
  }

  // ========== NAVEGACION DEL STEPPER ==========

  goToStep2(): void {
    this.buildItemsToCreate();
    this.stepper.next();
  }

  goBackToStep1(): void {
    this.stepper.previous();
  }

  // ========== ARMAR LISTA PARA PASO 2 ==========

  private buildItemsToCreate(): void {
    const items: IInsumoItemCreate[] = [];

    this.selectedFuels.forEach((id) => {
      const fuel = this.allFuels.find((f) => f.id === id);
      if (fuel)
        items.push({
          description: fuel.name,
          classification: InsumoClassification.COMBUSTIBLE,
          price: null,
          startDate: null,
        });
    });

    this.selectedGreases.forEach((id) => {
      const grease = this.allGreases.find((g) => g.id === id);
      if (grease)
        items.push({
          description: grease.name,
          classification: InsumoClassification.GRASA,
          price: null,
          startDate: null,
        });
    });

    this.selectedOils.forEach((id) => {
      const oil = this.allOils.find((o) => o.id === id);
      if (oil)
        items.push({
          description: oil.name,
          classification: OIL_TYPE_INSUMO_MAP[this.oilClassification],
          price: null,
          startDate: null,
        });
    });

    this.itemsToCreate = items;
  }

  // ========== PASO 2: PRECIOS ==========

  updatePrice(index: number, value: string): void {
    const price = value === '' ? null : parseFloat(value);
    this.itemsToCreate[index].price = price;

    // Auto-setear fecha de inicio a hoy si se ingresa un precio y no hay fecha
    if (price !== null && price > 0 && !this.itemsToCreate[index].startDate) {
      this.itemsToCreate[index].startDate = this.today;
    }
  }

  updateStartDate(index: number, value: string): void {
    this.itemsToCreate[index].startDate = value || null;
  }

  get hasInvalidPrice(): boolean {
    return this.itemsToCreate.some(
      (item) =>
        (item.price !== null && item.price < 0) ||
        (item.price !== null && item.price > 0 && !item.startDate),
    );
  }

  // ========== ACCIONES FINALES ==========

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    this.saving = true;

    const batchInput: IInsumoBatchCreate = {
      items: this.itemsToCreate.map((item) => ({
        description: item.description,
        classification: item.classification,
        price: item.price,
        startDate: item.startDate,
      })),
    };

    this.service.createInsumosFromNomenclators(batchInput).subscribe({
      next: (result: any) => {
        const created = result?.data?.createInsumosFromNomenclators ?? [];
        
        this.saving = false;
        this.snackBarService?.openSnackBar(
          GlobalFormInputsMessage.CREATE_SUCCESSFUL,
        );
        this.dialogRef.close(true);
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
}
