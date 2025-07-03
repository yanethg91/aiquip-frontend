/* eslint-disable max-len */
import { Component, Inject, OnInit } from '@angular/core';
import {
  APPROVAL_OF_TECHNICAL_DOWNGRADE_IMPORTS,
  APPROVAL_OF_TECHNICAL_DOWNGRADE_PROVIDERS,
} from './approval-of-technical-downgrade.dependencies';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  MatDialogRef,
  MatDialog,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { PeopleService } from '@feature/components/people/people.service';
import { ICreateFormApprovalOfTechnicalDowngrade } from '@shared/interfaces/create-form-approval-of-technical-downgrade.interface';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import { IDatasourceAC } from '@shared/auto-complete/datasource-ac.interface';
import {
  IPaginateOutDTO,
  IPaginateDTO,
} from '@shared/components/data-grid/component/interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { ITechRequestResumen } from './interfaces/approval-of-technical-downgrade.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { IEquipment } from '@feature/components/equipment/interface/equipment.interface';
import { IProvince } from '@shared/interfaces/province.interface';

//PDFMake
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { Content, TDocumentDefinitions } from 'pdfmake/interfaces';

@Component({
  selector: 'ai-approval-of-technical-downgrade',
  templateUrl: './approval-of-technical-downgrade.component.html',
  styleUrl: './approval-of-technical-downgrade.component.scss',
  standalone: true,
  imports: [APPROVAL_OF_TECHNICAL_DOWNGRADE_IMPORTS],
  providers: [APPROVAL_OF_TECHNICAL_DOWNGRADE_PROVIDERS],
})
export class ApprovalOfTechnicalDowngradeComponent implements OnInit {
  //Form
  approvalOfTechDownGForm!: FormGroup;

  //Obj
  request: ITechRequestResumen = this.data[0];
  equipment: IEquipment = this.data[0].equipment;
  legalPerson: ILegalPerson = this.data[0].equipment.legalPerson;
  province: IProvince = this.data[0].equipment.province;

  //PersonPosition AutoComplete-DataSource
  personPositionDataSource: IDatasourceAC<IPaginateOutDTO<IPeople>> | undefined;

  personPositionFields = ['personPosition.name'];
  personPositionCurrentValue = '';

  //Msgs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  //ChargaData
  legalPersonName!: string; //Nombre de la Entidad Solicitante
  legalPersonCode!: string; //Código de la Entidad Solicitante
  equipmentProvince!: string; //Provincia del equipo
  requestDate!: string; //Fecha de registro de la solicitud
  equipmentDirector!: string; //Nombre del director de equipos
  equipmentType!: string; //Tipo de equipo
  equipmentTypeInitials!: string; //Iniciales del Tipo de equipo
  equipmentBrand!: string; //Marca del equipo
  equipmentModel!: string; //Modelo del equipo
  equipmentTuition!: string; //Chapa del equipo
  equipmentManofactureY!: string; //Año de fabricación del equipo
  equipmentInvNo!: string; //No. Inventario del equipo
  equipmentSerial!: string; //No. de Serie del equipo

  //Input data
  reviewedByName: string = '';
  reviewedByPosition: string = '';
  backedByName: string = '';
  backedByPosition: string = '';
  approvedByName: string = '';
  approvedByPosition: string = '';

  //System-Date
  currentDate!: Date;
  formatedCurrentDate!: string;

  //Constructor
  constructor(
    public dialogRef: MatDialogRef<ICreateFormApprovalOfTechnicalDowngrade>,
    public dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA)
    public data: any,
    private personPositionService: PeopleService,
    private snackBarService: SnackBarService,
  ) {
    //Date and format
    this.currentDate = new Date();
    const day = this.currentDate.getDate().toString().padStart(2, '0');
    const month = (this.currentDate.getMonth() + 1).toString().padStart(2, '0'); // Los meses van de 0 a 11
    const year = this.currentDate.getFullYear();

    this.formatedCurrentDate = `${day}-${month}-${year}`;

    //Form
    this.approvalOfTechDownGForm =
      new FormGroup<ICreateFormApprovalOfTechnicalDowngrade>({
        reviewedBy: new FormControl('', {
          validators: [Validators.required],
        }),
        backedBy: new FormControl('', {
          validators: [Validators.required],
        }),
        approvedBy: new FormControl('', {
          validators: [Validators.required],
        }),
      });
  }

  ngOnInit() {
    this.legalPersonName = this.legalPerson.name;
    this.legalPersonCode = this.legalPerson.registryCode;
    this.equipmentProvince = this.province.name;
    this.equipmentDirector = this.request.equipmentDirector;
    this.requestDate = this.request.requestDate;
    this.equipmentType = this.equipment.classifier.equipmentType.name;
    this.equipmentTypeInitials =
      this.equipment.classifier.equipmentType.initials;
    this.equipmentBrand = this.equipment.classifier.brand.name;
    this.equipmentModel = this.equipment.classifier.model.name;
    this.equipmentTuition = this.equipment.tuition || 'No tiene';
    this.equipmentManofactureY = this.equipment.manofactureYear.toString();
    this.equipmentInvNo = this.equipment.noInventary.toString();
    this.equipmentSerial = this.equipment.sNumber || 'No tiene';

    this.loadPersonPosition();
  }

  //Inicio del AutoComplete de las personas y cargos
  loadPersonPosition() {
    this.personPositionDataSource = {
      load: (options: IPaginateDTO) => {
        return this.personPositionService.findAllPagination(
          options.skip,
          options.take,
          options.sortField,
          options.orSearchFields,
        );
      },
    };
  }

  personPositionShowExpression(personPosition: IPeople): string {
    if (!personPosition) return '';
    return `${personPosition?.name}`;
  }
  //Fin del AutoComplete de las personas y cargos

  //Funciones onChange
  onPersonPositionAutoSelected1(selectedObj: any) {
    this.reviewedByName = selectedObj.name;
    this.reviewedByPosition = selectedObj.position;
  }

  onPersonPositionAutoSelected2(selectedObj: any) {
    this.backedByName = selectedObj.name;
    this.backedByPosition = selectedObj.position;
  }

  onPersonPositionAutoSelected3(selectedObj: any) {
    this.approvedByName = selectedObj.name;
    this.approvedByPosition = selectedObj.position;
  }

  //Cancel
  cancel(): void {
    this.dialogRef.close(false);
  }

  //Imprimir y descargar
  print() {
    // Validar formulario completado para impresión
    if (this.approvalOfTechDownGForm.valid) {
      // Encabezado
      const headerContent: Content[] = [
        {
          text: 'Anexo Aprobación de bajas técnicas',
          style: 'header',
          margin: [0, 0, 0, 5], // Ajustamos margen inferior
        },
        {
          canvas: [
            {
              type: 'line',
              x1: 0,
              y1: 0,
              x2: 750, // Puedes ajustar este valor para cambiar el largo de la línea
              y2: 0,
              lineWidth: 1,
              lineColor: 'black',
            },
          ],
          margin: [0, 0, 0, 10], // Espacio entre la línea y el siguiente bloque
        },
      ];

      // Bloque inicial
      const initialBlockContent: Content[] = [
        {
          table: {
            widths: ['30%', '35%', '35%'],
            body: [
              [
                {
                  text: 'MICONS',
                  alignment: 'left',
                  bold: true,
                  margin: [0, 5, 0, 5],
                },
                {},
                {
                  text: 'Resolución:',
                  alignment: 'center',
                  bold: true,
                  margin: [0, 5, 0, 5],
                },
              ],
              [
                {
                  text: 'DIRECCIÓN DE EQUIPOS',
                  alignment: 'left',
                  bold: true,
                  margin: [0, 5, 0, 5],
                },
                {},
                {
                  text:
                    'Fecha de Confección/Impresión: ' +
                    this.formatedCurrentDate,
                  alignment: 'left',
                  margin: [0, 5, 0, 5],
                },
              ],
              [
                {
                  text: 'ANEXO APROBACIÓN DE BAJA TÉCNICA ',
                  alignment: 'center',
                  colSpan: 3,
                  bold: true,
                  margin: [0, 10, 0, 10], // Márgenes mayores para énfasis
                },
                {},
                {},
              ],
              [
                {
                  text: 'Código: ' + this.legalPersonCode,
                  alignment: 'left',
                  margin: [0, 5, 0, 5],
                },
                {},
                {},
              ],
            ],
          },
          layout: 'noBorders',
          margin: [0, 10, 0, 10],
        },
      ];

      // Tabla de información de la entidad
      const legalPersonTableContent: Content[] = [
        {
          table: {
            widths: ['70%', '30%'],
            body: [
              // Fila 1
              [
                { text: 'EMPRESA: ' + this.legalPersonName, alignment: 'left' },
                {
                  text: 'Registrada en: ' + this.requestDate,
                  rowSpan: 3,
                  alignment: 'left',
                },
              ],
              // Fila 2
              [
                {
                  text: 'PROVINCIA: ' + this.equipmentProvince,
                  alignment: 'left',
                },
                {},
              ],
              // Fila 3
              [
                {
                  text: 'DIRECTOR: ' + this.equipmentDirector,
                  alignment: 'left',
                },
                {},
              ],
            ],
          },
          layout: {
            hLineWidth: () => 1,
            vLineWidth: () => 1,
            hLineColor: () => '#444',
            vLineColor: () => '#444',
          },
          margin: [0, 20, 0, 0],
        },
      ];

      // Comunicado
      const statementContent: Content[] = [
        {
          table: {
            widths: ['100%'],
            body: [
              [
                {
                  text: 'Por este medio se le comunica y a continuación se relacionan los equipos comprendidos en la "APROBACIÓN DE BAJA"',
                  bold: true,
                  alignment: 'left',
                  margin: [0, 0, 0, 5],
                },
              ],
              [
                {
                  canvas: [
                    {
                      type: 'line',
                      x1: 0,
                      y1: 0,
                      x2: 750,
                      y2: 0,
                      lineWidth: 1,
                    },
                  ],
                  margin: [0, 0, 0, 10],
                },
              ],
            ],
          },
          layout: 'noBorders',
          margin: [0, 20, 0, 0],
        },
      ];

      // Tabla de equipo
      const equipmentTableContent: Content[] = [
        {
          table: {
            body: [
              [
                { text: 'No.', alignment: 'center' },
                { text: 'TIPO DE EQUIPO', alignment: 'center' },
                { text: 'SIGLAS', alignment: 'center' },
                { text: 'MARCA', alignment: 'center' },
                { text: 'MODELO', alignment: 'center' },
                { text: 'CHAPA', alignment: 'center' },
                { text: 'AÑO DE FABRICACIÓN', alignment: 'center' },
                { text: 'NO. INVENTARIO', alignment: 'center' },
                { text: 'SERIE', alignment: 'center' },
              ],
              [
                { text: '1', alignment: 'center' },
                {
                  text: this.equipmentType,
                  alignment: 'center',
                  noWrap: false,
                },
                { text: this.equipmentTypeInitials, alignment: 'center' },
                {
                  text: this.equipmentBrand,
                  alignment: 'center',
                  noWrap: false,
                },
                {
                  text: this.equipmentModel,
                  alignment: 'center',
                  noWrap: false,
                },
                { text: this.equipmentTuition, alignment: 'center' },
                { text: this.equipmentManofactureY, alignment: 'center' },
                { text: this.equipmentInvNo, alignment: 'center' },
                { text: this.equipmentSerial, alignment: 'center' },
              ],
            ],
          },
          layout: 'grid',
          margin: [0, 10, 0, 10],
        },
      ];

      // Seccion de Firmas
      const signTableBlock: Content[] = [
        {
          table: {
            widths: ['33%', '34%', '33%'], // 3 columnas equilibradas
            body: [
              // Fila 1 - Líneas para firma
              [
                { text: '_________________________', alignment: 'center' },
                { text: '_________________________', alignment: 'center' },
                { text: '_________________________', alignment: 'center' },
              ],
              // Fila 2 - Etiquetas
              [
                { text: 'REVISIÓN', alignment: 'center' },
                { text: 'AVAL', alignment: 'center' },
                { text: 'APROBACIÓN', alignment: 'center' },
              ],
              // Fila 3 - Nombres
              [
                { text: this.reviewedByName, alignment: 'center' },
                { text: this.backedByName, alignment: 'center' },
                { text: this.approvedByName, alignment: 'center' },
              ],
              // Fila 4 - Cargos
              [
                { text: this.reviewedByPosition, alignment: 'center' },
                { text: this.backedByPosition, alignment: 'center' },
                { text: this.approvedByPosition, alignment: 'center' },
              ],
            ],
          },
          layout: 'noBorders', // sin líneas de celda
          margin: [0, 20, 0, 0], // espacio superior
        },
      ];

      // Bloque final
      // const footerContent: Content[] = [
      //   {
      //     table: {
      //       widths: ['33%', '34%', '33%'],
      //       body: [
      //         //Nombres
      //         [
      //           {
      //             text: 'Entidad que entrega:',
      //             alignment: 'left',
      //             bold: true,
      //           },
      //           {
      //             text: 'Entidad que recibe:',
      //             alignment: 'center',
      //             bold: true,
      //           },
      //           {
      //             text: 'Avalado por:',
      //             alignment: 'left',
      //             bold: true,
      //             margin: [70, 0, 0, 0],
      //           },
      //         ],
      //         [
      //           {
      //             text: this.deliverPersonName,
      //             alignment: 'left',
      //           },
      //           {
      //             text: this.receivePersonName,
      //             alignment: 'center',
      //           },
      //           {
      //             text: this.backedByName,
      //             alignment: 'left',
      //             margin: [70, 0, 0, 0],
      //           },
      //         ],
      //         //Cargos
      //         [
      //           {
      //             text: 'Cargo:',
      //             alignment: 'left',
      //             bold: true,
      //             margin: [0, 20, 0, 0],
      //           },
      //           {
      //             text: 'Cargo:',
      //             alignment: 'center',
      //             bold: true,
      //             margin: [0, 20, 0, 0],
      //           },
      //           {},
      //         ],
      //         [
      //           {
      //             text: this.deliverPersonPosition,
      //             alignment: 'left',
      //           },
      //           {
      //             text: this.receivePersonPosition,
      //             alignment: 'center',
      //           },
      //           {},
      //         ],
      //         //Firmas y cuños
      //         [
      //           {
      //             text: 'Firma:',
      //             alignment: 'left',
      //             bold: true,
      //             margin: [0, 20, 0, 0],
      //           },
      //           {
      //             text: 'Firma:',
      //             alignment: 'center',
      //             bold: true,
      //             margin: [0, 20, 0, 0],
      //           },
      //           {
      //             text: 'Firma:',
      //             alignment: 'left',
      //             bold: true,
      //             margin: [70, 20, 0, 0],
      //           },
      //         ],
      //         [
      //           {
      //             text: 'Cuño:',
      //             alignment: 'left',
      //             bold: true,
      //             margin: [0, 5, 0, 0],
      //           },
      //           {
      //             text: 'Cuño:',
      //             alignment: 'center',
      //             bold: true,
      //             margin: [0, 5, 0, 0],
      //           },
      //           {
      //             text: 'Cuño:',
      //             alignment: 'left',
      //             bold: true,
      //             margin: [70, 5, 0, 0],
      //           },
      //         ],
      //       ],
      //     },
      //     layout: 'noBorders', // opcional, para quitar bordes de la tabla
      //   },
      // ];

      // Ensamblar el content en el orden deseado
      const content: Content[] = [
        ...headerContent,
        ...initialBlockContent,
        ...legalPersonTableContent,
        ...statementContent,
        ...equipmentTableContent,
        ...signTableBlock,
        // ...tableContent,
        // ...footerContent,
      ];

      // Definicion del doc
      const docDefinition: TDocumentDefinitions = {
        pageSize: 'A3',
        content,
        styles: {
          header: {
            fontSize: 14,
            bold: true,
          },
        },
      };

      // Abrir el pdf
      pdfMake.vfs = pdfFonts.pdfMake.vfs;
      pdfMake.createPdf(docDefinition).open();
    } else {
      // lol
      this.snackBarService?.openSnackBar(
        'Complete el anexo antes de imprimir o descargar',
        'error',
      );
    }
  }

  createRow(cells: { text: string; span: number }[]): any[] {
    const row: any[] = [];
    cells.forEach((cell) => {
      row.push({ text: cell.text, colSpan: cell.span, alignment: 'center' });
      for (let i = 1; i < cell.span; i++) row.push({});
    });
    return row;
  }
}
