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
import { ReportEquipmentWithEngineWithoutSerialNumberService } from '@feature/components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.service';
import { ReportEntityAndBrandService } from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.service';
import { ReportEquipmentByEngineTypeService } from '@feature/components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.service';
import { ReportFilteringDataTransferService } from '@feature/components/reports/reports-filtering/report-filtering-data-transfer.service';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  @ViewChild('legalPersonInput')
  legalPersonInput!: ElementRef<HTMLInputElement>;

  allLegalPersons: ILegalPersonInterface[] = [];
  separatorKeysCodes: number[] = [ENTER, COMMA];
  legalPersonCtrl = new FormControl('');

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
    private serviceDataTransfer: ReportFilteringDataTransferService,
  ) {
    this.formPresenter.loadLegalPerson();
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

  remove(legalPerson: ILegalPersonInterface) {
    const index = this.initialLegalPersons.findIndex(
      (item) => item.name === legalPerson.name,
    );
    if (index >= 0) {
      this.initialLegalPersons.splice(index, 1);
      this.announcer.announce(`Eliminado ${legalPerson.name}`);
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
        this.router.navigate(['reports/report411']);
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
        break;
      case '8':
        break;
      case '9':
        this.router.navigate(['reports/reportRepeatedInventoryNumber'], {
          queryParams: {
            state: JSON.stringify(dataTransferInterface),
          },
        });
        break;
      case '10':
        this.router.navigate(['reports/report-unsuscribe-request']);
        break;
      case '11':
        break;
      case '12':
        this.router.navigate(['reports/report-depreciation']);
        break;
    }
  }

  trackLegalPerson(index: number, item: ILegalPersonInterface): string {
    return item.name;
  }

  private filter(value: string): ILegalPersonInterface[] {
    const filterValue = value.toLowerCase();
    return this.allLegalPersons.filter((legalPerson) =>
      legalPerson.name.toLowerCase().includes(filterValue),
    );
  }
}
