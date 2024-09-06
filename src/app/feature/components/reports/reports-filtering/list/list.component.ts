import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatOption } from '@angular/material/autocomplete';

interface ILegalPerson {
  id: string;
  name: string;
}

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  legalPersonControl = new FormControl<ILegalPerson | null>(null);
  selectFormControl = new FormControl('');
  selectedOptions: any[] = [];

  @ViewChild('allSelected') allSelected!: MatOption;
  formGroup!: FormGroup;

  legalPersons: ILegalPerson[] = [
    {
      id: '00044039-8380-4be6-8f25-3c3ba0457205',
      name: 'COOPERATIVA LA CASONA DE 17',
    },
    { id: '0014881a-085c-45f4-9a11-4e82c9fd025a', name: 'Virturo Acosta' },
    {
      id: '00161398-23ca-4642-b51e-9b3177ef5981',
      name: 'COOPERATIVA LA BODEGA',
    },
    {
      id: '001f12ad-9507-4812-9df0-2bb5eab1c2ce',
      name: 'EMPRESA PROVINCIAL DE SUMINISTROS DE ALIMENTOS DE CIUDAD DE LA HABANA',
    },
    { id: '00255453-477e-4dbe-8fff-98099185fe27', name: 'MARIO ALARCON' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.formGroup = this.fb.group({
      selectedOptions: [[]],
    });
  }

  toggleAllSelection() {
    if (this.allSelected.selected) {
      this.formGroup.get('selectedOptions')?.setValue([...this.legalPersons]);
    } else {
      this.formGroup
        .get('selectedOptions')
        ?.setValue([...this.selectedOptions]);
    }
  }

  getSelectedLegalPersons() {
    if (this.allSelected.selected) {
      console.log(
        'Todas las Entidades seleccionadas: ',
        this.formGroup.get('selectedOptions')?.value,
      );
    } else {
      console.log('Entidades seleccionadas: ', this.selectedOptions);
    }
  }
}
