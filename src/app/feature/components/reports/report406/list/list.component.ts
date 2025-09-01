import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import {
  EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW,
  EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC,
  EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_FIELDS,
  EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC,
} from '@feature/components/reports/report406/auxiliar/report406-auxiliar';
import { EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG } from '@feature/components/reports/report406/auxiliar/report406-config';
import { Report406Service } from '../report406.service';
import { IReport406FieldsInterface } from '@feature/components/reports/report406/auxiliar/report406-interface';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { ActivatedRoute } from '@angular/router';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  //System-Date
  currentDate: Date;
  currentDateFormated: string;

  //Entities selected by the filter
  legalPeopleSelected!: string;
  includeChilds!: string;

  //Table
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_FIELDS;
  tableTotal: ITablePartial[] = EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> =
    EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG;

  //Data
  data: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  //Calculations
  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC(
      this.data.data as IReport406FieldsInterface[],
    ),

    tableTotal: EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC(
      this.data.data as IReport406FieldsInterface[],
    ),
  };

  constructor(
    private readonly reportService: Report406Service,
    private activatedRoute: ActivatedRoute,
    private reportsExportService: ReportsExportService,
  ) {
    //Date and format
    this.currentDate = new Date();
    this.currentDateFormated = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });
  }

  //Data
  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      
      // Guardar los datos de transferencia para usar en la exportación
      this.transferData = dataTransfered;

      this.getLegalPeopleSelected(dataTransfered);

      return this.reportService
        .findAllPagination(dataTransfered.legalPersonIds)
        .subscribe((data) => {
          for (let i = 0; i < data.length; i++) {
            const datum = data[i];
            this.data.data.push({
              codeEqType: `${datum.classifier.equipmentType.code} /
              ${datum.classifier.equipmentType.name}`,
              initials: datum.classifier.equipmentType.initials,
              brand: datum.classifier.brand.name,
              model: datum.classifier.model.name,
              noInventary: datum.noInventary,
              country: datum.classifier.country.name,
              classifierCode: datum.classifier.code,
              tuition: datum.tuition ? datum.tuition : 'No tiene',
              technicalState: datum.technicalState.name,
              manofactureYear: datum.manofactureYear,
              initialValue: datum.initialValue,
              sNumber: datum.sNumber ? datum.sNumber : 'No tiene',
              currentSituation: datum.currentSituation.name,
              legalPerson: datum.legalPerson
                ? datum.legalPerson.name
                : 'Sin datos',
              depreciation: 'Sin datos',
              registryCode: datum.legalPerson
                ? datum.legalPerson.registryCode
                : 'Sin datos',
              entity: 'Sin datos',
              organism: 'Sin datos',
            });
          }
          if (data.length === 0) {
            this.data.data.push({
              codeEqType: 'Sin datos',
              initials: 'Sin datos',
              brand: 'Sin datos',
              model: 'Sin datos',
              noInventary: 'Sin datos',
              country: 'Sin datos',
              countryCode: 'Sin datos',
              tuition: 'Sin datos',
              technicalState: 'Sin datos',
              manofactureYear: 'Sin datos',
              initialValue: 'Sin datos',
              sNumber: 'Sin datos',
              currentSituation: 'Sin datos',
              legalPerson: 'Sin datos',
              depreciation: 'Sin datos',
              registryCode: 'Sin datos',
              entity: 'Sin datos',
              organism: 'Sin datos',
            });
          }

          this.partial = {
            totalPartial: EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC(
              this.data.data as IReport406FieldsInterface[],
            ),
            tableTotal: EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC(
              this.data.data as IReport406FieldsInterface[],
            ),
          };
        });
    });
  }

  getLegalPeopleSelected(dataTransfered: IDataTransferInterface) {
    if (
      dataTransfered.legalPersonIds != null &&
      dataTransfered.legalPersonIds.length > 0
    ) {
      this.reportService
        .findAllLegalPeopleNames(dataTransfered.legalPersonIds)
        .subscribe({
          next: (names) => {
            this.legalPeopleSelected = names;
          },
          error: (err) => {},
        });
    } else {
      this.legalPeopleSelected = 'Entidades del usuario por rol';
    }

    if (dataTransfered.includeChilds == true) {
      this.includeChilds = 'SI';
    } else {
      this.includeChilds = 'NO';
    }
  }

  customHeader(index: number, data: any) {
    if (!this.lastValueInTable) {
      this.lastValueInTable = new Set<string>();
    }
    if (
      !this.lastValueInTable.has(
        data[EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG.groupByField!] as string,
      );
      return true;
    } else {
      return false;
    }
  }

  customTotal = (index: number, data: any) => {
    if (this.data.data[index + 1] == undefined) {
      return true;
    }
    if (
      this.data.data[index + 1][
        EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG.groupByField!
      ] == data[EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG.groupByField!]
    ) {
      return false;
    } else {
      return true;
    }
  };

  /**
   * Exporta el reporte actual a Excel
   */
  exportToExcel(): void {
    if (!this.transferData) {
      alert('No hay datos para exportar');
      return;
    }

    const reportData = {
      fileName: 'aiquip/reporte-406.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.currentDateFormated,
      }
    };

    const filename = `reporte-406-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
