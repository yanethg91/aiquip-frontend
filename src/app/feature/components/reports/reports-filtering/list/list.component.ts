import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ReportFilteringService } from '@feature/components/reports/reports-filtering/report-filtering.service';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Observable } from 'rxjs/internal/Observable';
import { startWith } from 'rxjs/operators';
import { map } from 'rxjs';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { MatChipInputEvent } from '@angular/material/chips';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { Router } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { MatDialog } from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { EntityOrganismModel } from '@feature/components/reports/reports-filtering/model/entity-organism.model';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  @ViewChild('legalPersonInput')
  legalPersonInput!: ElementRef<HTMLInputElement>;

  @ViewChild('osdeInput')
  osdeInput!: ElementRef<HTMLInputElement>;

  allOsdes: ILegalPersonInterface[] = [];
  osdesCtrl = new FormControl('');

  allLegalPersons: ILegalPersonInterface[] = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  legalPersonCtrl = new FormControl({ value: '', disabled: true });

  filteredOsdes: Observable<ILegalPersonInterface[]> | undefined;
  initialOsdes: ILegalPersonInterface[] = [];

  filteredLegalPersons: Observable<ILegalPersonInterface[]> | undefined;
  initialLegalPersons: ILegalPersonInterface[] = [];

  announcer = inject(LiveAnnouncer);

  reportForm: FormGroup;
  checkFormGroup: FormGroup;

  selectedOrganism: string = '';

  // para almacenar los organismos seleccionados y así habilitar o deshabilitar el includeChilds
  selectedOrganismList: string[] = [];

  entityOrganismList: EntityOrganismModel[] = [];

  currentDate: Date;
  formattedCurrentDate: string;
  private transferData: any = {};

  constructor(
    private service: ReportFilteringService,
    private router: Router,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private snackBarDialog: SnackBarService,
    private reportsExportService: ReportsExportService,
  ) {
    this.currentDate = new Date();
    this.formattedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });
    
    this.service
      .findAllInmediateChildrens('d8f05d50-f31d-401e-abc4-b8c4e572845e')
      .subscribe((data) => {
        this.allOsdes = data;
      });
    // this.service.findAllPagination(0, -1).subscribe((data) => {
    //   this.allLegalPersons = data.items;
    // });
    this.reportForm = this.fb.group({
      selectedReport: [''],
    });
    this.checkFormGroup = this.fb.group({
      includeSubordinateEntities: [{ value: false, disabled: true }],
    });
  }

  ngOnInit(): void {
    this.filteredOsdes = this.osdesCtrl.valueChanges.pipe(
      startWith(null),
      map((osde: string | null) =>
        osde ? this.filterOsde(osde) : this.allOsdes.slice(),
      ),
    );

    this.filteredLegalPersons = this.legalPersonCtrl.valueChanges.pipe(
      startWith(null),
      map((legalPerson: string | null) =>
        legalPerson ? this.filter(legalPerson) : this.allLegalPersons.slice(),
      ),
    );

    this.osdesCtrl.valueChanges.subscribe((selectedOsde) => {
      if (selectedOsde) {
        this.legalPersonCtrl.enable();
      } else {
        this.legalPersonCtrl.disable();
      }
    });
  }

  add(event: MatChipInputEvent) {
    const value = (event.value || '').trim();
    if (value) {
      this.initialLegalPersons.push({ id: event.value, name: value });
    }
    event.chipInput.clear();
    this.legalPersonCtrl.setValue(null);
  }

  addOsde(event: MatChipInputEvent) {
    const value = (event.value || '').trim();
    if (value) {
      this.initialOsdes.push({ id: event.value, name: value });
    }
    event.chipInput.clear();
    this.osdesCtrl.setValue(null);
  }

  remove(legalPerson: ILegalPersonInterface) {
    const index = this.initialLegalPersons.findIndex(
      (item) => item.name === legalPerson.name,
    );
    if (index >= 0) {
      this.initialLegalPersons.splice(index, 1);
      this.announcer.announce(`Eliminado ${legalPerson.name}`);
    }
  }

  removeOsde(osde: ILegalPersonInterface) {
    const index = this.initialOsdes.findIndex(
      (item) => item.name === osde.name,
    );
    if (index >= 0) {
      this.initialOsdes.splice(index, 1);
      this.announcer.announce(`Eliminado ${osde.name}`);
    }
  }

  selected(event: MatAutocompleteSelectedEvent) {
    this.initialLegalPersons.push({
      id: event.option.value,
      name: event.option.viewValue,
    });

    this.entityOrganismList.push(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      new EntityOrganismModel(this.selectedOrganism, event.option.value),
    );

    this.legalPersonInput.nativeElement.value = '';
    this.legalPersonCtrl.setValue(null);
  }

  selectedOsde(event: MatAutocompleteSelectedEvent) {
    if (event.option && event.option.value) {
      this.initialOsdes.push({
        id: event.option.value,
        name: event.option.viewValue,
      });

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.fetchLegalPersons(event.option.value);
      this.selectedOrganism = event.option.viewValue;
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.selectedOrganismList.push(event.option.value);
      console.log('Organismos seleccionados: ', this.selectedOrganismList);
      this.onSelectedOrganismListChange();
    }
    this.osdeInput.nativeElement.value = '';
    this.osdesCtrl.setValue(null);
  }

  onSelectedOrganismListChange(): void {
    if (this.selectedOrganismList.length > 0) {
      this.checkFormGroup.get('includeSubordinateEntities')?.enable();
    } else {
      this.checkFormGroup.get('includeSubordinateEntities')?.disable();
    }
  }

  fetchLegalPersons(osdeId: string) {
    this.service.findAllInmediateChildrens(osdeId).subscribe((data) => {
      this.allLegalPersons = data;
      this.legalPersonCtrl.enable();
    });
  }

  onRadioChange() {
    console.log(
      'Radio seleccionado: ',
      this.reportForm.get('selectedReport')?.value,
    );
  }

  onSubmitReportByOptionSelected() {
    const selectedValue = this.reportForm.get('selectedReport')?.value;
    if (!selectedValue) {
      this.snackBarDialog.openSnackBar(
        'Debe seleccionar un reporte antes de hacer click en el botón Generar.',
        'error',
        {
          duration: 30000,
          horizontalPosition: 'center',
        },
        '',
        true,
      );
    } else {
      const osdesIds: string[] = [];
      for (let i = 0; i < this.initialOsdes.length; i++) {
        osdesIds.push(this.initialOsdes[i].id);
      }

      const legalPersonIds: string[] = [];
      for (let i = 0; i < this.initialLegalPersons.length; i++) {
        legalPersonIds.push(this.initialLegalPersons[i].id);
      }

      const includeSubordinates = this.checkFormGroup.get(
        'includeSubordinateEntities',
      )?.value;

      const dataTransferInterface: IDataTransferInterface = {
        legalPersonIds: legalPersonIds,
        includeChilds: includeSubordinates,
        organismIds: osdesIds,
      };

      switch (selectedValue) {
        case '1':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report406'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '2':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report411'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '3':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report415'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '4':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/reportEntityAndBrand'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '5':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report-equipments-by-engine-type'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '6':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(
            ['reports/report-equipments-with-engine-without-serial-number'],
            {
              queryParams: {
                state: JSON.stringify(dataTransferInterface),
              },
            },
          );
          break;
        case '7':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report-unregistered-equipment'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '8':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(
            ['reports/report-equipment-without-serial-number'],
            {
              queryParams: {
                state: JSON.stringify(dataTransferInterface),
              },
            },
          );
          break;
        case '9':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report-unsuscribe-request'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '10':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(
            ['reports/report-equipments-with-repeated-inventory-number'],
            {
              queryParams: {
                state: JSON.stringify(dataTransferInterface),
              },
            },
          );
          break;
        case '11':
          for (let i = 0; i < this.initialOsdes.length; i++) {
            dataTransferInterface.legalPersonIds?.push(this.initialOsdes[i].id);
          }

          this.router.navigate(['reports/report-depreciation'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '12':
          dataTransferInterface.entityOrganismModel = this.entityOrganismList;
          this.router.navigate(['reports/report-equip-by-osde'], {
            queryParams: {
              state: JSON.stringify(dataTransferInterface),
            },
          });
          break;
        case '13':
          dataTransferInterface.entityOrganismModel = this.entityOrganismList;
          this.router.navigate(
            ['reports/report-overdue-requests-discharge-transfer'],
            {
              queryParams: {
                state: JSON.stringify(dataTransferInterface),
              },
            },
          );
          break;
      }
    }
  }

  trackLegalPerson(index: number, item: ILegalPersonInterface): string {
    return item.name;
  }

  trackOsde(index: number, item: ILegalPersonInterface): string {
    return item.name;
  }

  private openAlertDialog(): void {
    const dialogRef = this.dialog.open(MatDialog);
    dialogRef.afterClosed().subscribe((result) => {
      console.log('Cerrar alerta.');
    });
  }

  private filter(value: string): ILegalPersonInterface[] {
    const filterValue = value.toLowerCase();
    return this.allLegalPersons.filter((legalPerson) =>
      legalPerson.name.toLowerCase().includes(filterValue),
    );
  }

  private filterOsde(value: string): ILegalPersonInterface[] {
    const filterValue = value.toLowerCase();
    return this.allOsdes.filter((osde) =>
      osde.name.toLowerCase().includes(filterValue),
    );
  }
}
