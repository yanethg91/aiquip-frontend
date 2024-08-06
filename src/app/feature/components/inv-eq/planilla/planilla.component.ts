import { Component, Inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { ICreateFormPlanillaInv } from '@shared/interfaces/create-form-inv-eq-planilla';
import { AiValidators } from '@shared/validators/ai-validators.class';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TitleComponent } from '@shared/components/title/title.component';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { InventaryEquipmentService } from '@feature/components/inventary-equipment/inventary-equipment.service';
import { MatSelectModule} from "@angular/material/select";
import {IPeople} from "@feature/components/people/interfaces/people.interface";
import {PeopleService} from "@feature/components/people/people.service";
import {IPaginateOutDTO} from "@shared/components/data-grid/component/interface";
import {map, Observable} from "rxjs";

@Component({
  selector: 'ai-planilla',
  templateUrl: './planilla.component.html',
  styleUrls: ['./planilla.component.scss'],
  standalone: true,
  providers: [InventaryEquipmentService, PeopleService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatRadioModule,
    MatCheckboxModule,
    MatSelectModule,
  ],
})
export class PlanillaComponent implements OnInit {
  //Form
  createForm!: FormGroup;

  //System-Date
  fechaActual: Date;
  fechaFormateada: string;

  //Data
  equipmentType: string = '';
  country: string = '';
  province: string = '';
  brand: string = '';
  model: string = '';
  serial: string = '';
  tuition: string = '';
  manofactureYear: string = '';
  startUp: string = '';
  noInventary: string = '';
  fundamental: string = '';
  uomPF: string = '';
  original!: boolean;
  technicalState: string = '';
  currentSituation: string = '';
  initialValue: string = '';

  //Checkbox
  isCheckedT1 = false;
  isCheckedT2 = false;
  isCheckedT3 = false;
  isCheckedS1 = false;
  isCheckedS2 = false;
  isCheckedS3 = false;
  isOriginal = false;
  isConverted = false;

  people!: Observable<IPaginateOutDTO<IPeople>>;
  peopleList: IPeople[] = [];
  selectedPosition1: string = '';
  selectedPosition2: string = '';

  constructor(
    private service: InventaryEquipmentService,
    private peopleService: PeopleService,
    public dialogRef: MatDialogRef<ICreateFormPlanillaInv>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    //Date and format
    this.fechaActual = new Date();
    this.fechaFormateada = this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long', // nombre del día de la semana
      day: '2-digit', // día del mes
      month: '2-digit', // nombre del mes
      year: 'numeric', // año
    });

    //Form
    this.createForm = new FormGroup<ICreateFormPlanillaInv>({
      id: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      person: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      position: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.MEDIUM_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
    });
  }

  ngOnInit() {
    this.chargeData();
  }

  chargeData() {
    this.equipmentType = this.data.obj.classifier.equipmentType.name;
    this.country = this.data.obj.classifier.country.name;
    this.province = this.data.obj.province.name;
    this.brand = this.data.obj.classifier.brand.name;
    this.model = this.data.obj.classifier.model.name;
    this.serial = this.data.obj.sNumber;
    this.manofactureYear = this.data.obj.manofactureYear;
    this.startUp = this.data.obj.startUp;
    this.tuition = this.data.obj.tuition;
    this.noInventary = this.data.obj.noInventary;
    this.fundamental = this.data.obj.fundamental;
    this.uomPF = this.data.obj.uomPF.name;
    this.original = this.data.obj.original;
    this.technicalState = this.data.obj.technicalState.name;
    this.currentSituation = this.data.obj.currentSituation.name;
    this.initialValue = this.data.obj.initialValue;

    this.peopleService.findAllPagination().subscribe(paginateOutDTO => {
      this.peopleList = paginateOutDTO.items;
    });


    if (this.data.obj.technicalState.name == 'Bueno') {
      this.isCheckedT1 = true;
    }

    if (this.data.obj.technicalState.name == 'Regular') {
      this.isCheckedT2 = true;
    }

    if (this.data.obj.technicalState.name == 'Malo') {
      this.isCheckedT3 = true;
    }

    if (this.data.obj.currentSituation.name == 'Producción') {
      this.isCheckedS1 = true;
    }

    if (this.data.obj.currentSituation.name == 'Conservación') {
      this.isCheckedS2 = true;
    }

    if (this.data.obj.currentSituation.name == 'Proceso de Baja') {
      this.isCheckedS3 = true;
    }

    if (this.data.obj.original == true) {
      this.isOriginal = true;
    } else {
      this.isConverted = true;
    }
  }

  onPersonSelected1(person: IPeople) {
    this.selectedPosition1 = person.position;
  }

  onPersonSelected2(person: IPeople) {
    this.selectedPosition2 = person.position;
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    this.dialogRef.close(false);
  }
}
