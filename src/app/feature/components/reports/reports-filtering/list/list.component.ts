import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ReportFilteringPresenterService } from '@feature/components/reports/reports-filtering/presenter/report-filtering.presenter.service';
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
  legalPersonCtrl = new FormControl('');

  filteredOsdes: Observable<ILegalPersonInterface[]> | undefined;
  initialOsdes: ILegalPersonInterface[] = [];

  filteredLegalPersons: Observable<ILegalPersonInterface[]> | undefined;
  initialLegalPersons: ILegalPersonInterface[] = [];

  announcer = inject(LiveAnnouncer);

  public readonly formPresenter: ReportFilteringPresenterService = inject(
    ReportFilteringPresenterService,
  );

  reportForm: FormGroup;
  checkFormGroup: FormGroup;

  constructor(
    private service: ReportFilteringService,
    private router: Router,
    private fb: FormBuilder,
  ) {
    this.formPresenter.loadLegalPerson();
    this.service
      .findAllNacionChildrensPagination('d8f05d50-f31d-401e-abc4-b8c4e572845e')
      .subscribe((data) => {
        this.allOsdes = data;
      });
    this.service.findAllPagination(0, -1).subscribe((data) => {
      this.allLegalPersons = data.items;
    });
    this.reportForm = this.fb.group({
      selectedReport: [''],
    });
    this.checkFormGroup = this.fb.group({
      includeSubordinateEntities: false,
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
  }

  add(event: MatChipInputEvent) {
    console.log(event);
    const value = (event.value || '').trim();
    if (value) {
      this.initialLegalPersons.push({ id: event.value, name: value });
    }
    event.chipInput.clear();
    this.legalPersonCtrl.setValue(null);
  }

  addOsde(event: MatChipInputEvent) {
    console.log(event);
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
    this.legalPersonInput.nativeElement.value = '';
    this.legalPersonCtrl.setValue(null);
  }

  selectedOsde(event: MatAutocompleteSelectedEvent) {
    this.initialOsdes.push({
      id: event.option.id,
      name: event.option.viewValue,
    });
    this.osdeInput.nativeElement.value = '';
    this.osdesCtrl.setValue(null);
  }

  onRadioChange() {
    console.log(
      'Radio seleccionado: ',
      this.reportForm.get('selectedReport')?.value,
    );
  }

  onSubmitReportByOptionSelected() {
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
    };

    const selectedValue = this.reportForm.get('selectedReport')?.value;

    console.log('Incluye subordinados: ', includeSubordinates);
    switch (selectedValue) {
      case '1':
        this.router.navigate(['reports/report406'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '2':
        this.router.navigate(['reports/report411'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '3':
        this.router.navigate(['reports/report415'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '4':
        this.router.navigate(['reports/reportEntityAndBrand'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '5':
        this.router.navigate(['reports/report-equipments-by-engine-type'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '6':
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
        this.router.navigate(['reports/report-unregistered-equipment'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '8':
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
        this.router.navigate(['reports/report-unsuscribe-request'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '10':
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
        this.router.navigate(['reports/report-depreciation'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '12':
        this.router.navigate(['reports/report-equip-by-osde'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
    }
  }

  trackLegalPerson(index: number, item: ILegalPersonInterface): string {
    return item.name;
  }

  trackOsde(index: number, item: ILegalPersonInterface): string {
    return item.name;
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
