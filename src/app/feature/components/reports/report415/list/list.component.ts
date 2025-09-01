import { Component, OnInit } from '@angular/core';
import { Report415Service } from '@feature/components/reports/report415/report415-service';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  EQUIPMENT_PARTIAL_ROW_CALC_REPORT415,
  EQUIPMENT_TOTAL_ROW_CALC_REPORT415,
  EQUIPMENT_PARTIAL_ROW_REPORT415,
  EQUIPMENT_TABLE_FIELDS_REPORT415,
} from '@feature/components/reports/report415/auxiliar/report415-auxiliar';
import { EQUIPMENT_TABLE_CONFIG_REPORT415 } from '@feature/components/reports/report415/auxiliar/report415-config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IReport415FieldsInterface } from '@feature/components/reports/report415/auxiliar/report415-interface';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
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
  currentYear = new Date().getFullYear();

  //Entities selected by the filter
  legalPeopleSelected!: string;
  includeChilds!: string;

  //Data
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS_REPORT415;
  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW_REPORT415;
  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG_REPORT415;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC_REPORT415(
      this.data.data as IReport415FieldsInterface[],
    ),

    tableTotal: EQUIPMENT_TOTAL_ROW_CALC_REPORT415(
      this.data.data as IReport415FieldsInterface[],
    ),
  };

  constructor(
    private readonly reportService: Report415Service,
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

            // Checking if the equipment code exists
            const existingCode = this.data.data.findIndex(
              (item: any) => item.code === datum.classifier.equipmentType.code,
            );

            let targetIndex;

            if (existingCode !== -1) {
              targetIndex = existingCode;
              this.data.data[existingCode].equipmentCount++;

              const equipmentCount =
                this.data.data[existingCode].equipmentCount;

              // Update useLife average
              const totalUseLife =
                this.data.data[existingCode].totalUseLife || 0;
              this.data.data[existingCode].totalUseLife =
                totalUseLife + datum.useLife;
              this.data.data[existingCode].avgUseLife = parseFloat(
                (
                  this.data.data[existingCode].totalUseLife / equipmentCount
                ).toFixed(2),
              );

              // Update fundamental average
              const totalfundamental =
                this.data.data[existingCode].totalfundamental || 0;
              this.data.data[existingCode].totalfundamental =
                totalfundamental + datum.fundamental;
              this.data.data[existingCode].avgFundamental = parseFloat(
                (
                  this.data.data[existingCode].totalfundamental / equipmentCount
                ).toFixed(2),
              );

              // Update age average
              const totalAge = this.data.data[existingCode].totalAge || 0;

              this.data.data[existingCode].totalAge =
                totalAge + (this.currentYear - datum.manofactureYear);
              this.data.data[existingCode].avgAge = parseFloat(
                (
                  this.data.data[existingCode].totalAge / equipmentCount
                ).toFixed(2),
              );

              // Update initialValue average
              const totalInitialValue =
                this.data.data[existingCode].totalInitialValue || 0;

              this.data.data[existingCode].totalInitialValue =
                totalInitialValue + datum.initialValue;
              this.data.data[existingCode].avgInitialValue = parseFloat(
                (
                  this.data.data[existingCode].totalInitialValue /
                  equipmentCount
                ).toFixed(2),
              );

              // Update price average
              const totalPrice = this.data.data[existingCode].totalPrice || 0;

              this.data.data[existingCode].totalPrice =
                totalPrice + datum.price;
              this.data.data[existingCode].avgPrice = parseFloat(
                (
                  this.data.data[existingCode].totalPrice / equipmentCount
                ).toFixed(2),
              );

              // Checking if the country is different
              const differentCountry = this.data.data.findIndex(
                (item: any) =>
                  item.code === datum.classifier.equipmentType.code &&
                  item.country !== datum.classifier.country.name,
              );

              if (differentCountry !== -1) {
                this.data.data[differentCountry].countryCount++;
              }

              // Checking if the brand is different
              const differentBrand = this.data.data.findIndex(
                (item: any) =>
                  item.code === datum.classifier.equipmentType.code &&
                  item.brand !== datum.classifier.brand.name,
              );

              if (differentBrand !== -1) {
                this.data.data[differentBrand].brandCount++;
              }

              // Checking if the model is different
              const differentModel = this.data.data.findIndex(
                (item: any) =>
                  item.code === datum.classifier.equipmentType.code &&
                  item.model !== datum.classifier.model.name,
              );

              if (differentModel !== -1) {
                this.data.data[differentModel].modelCount++;
              }
            } else {
              // Creating a new object
              const newObject = {
                code: datum.classifier.equipmentType.code,
                equipmentType: datum.classifier.equipmentType.name,
                equipmentCount: 1,
                country: datum.classifier.country.name,
                countryCount: 1,
                brand: datum.classifier.brand.name,
                brandCount: 1,
                model: datum.classifier.model.name,
                modelCount: 1,
                totalUseLife: datum.useLife,
                avgUseLife: datum.useLife,
                totalFundamental: datum.fundamental,
                avgFundamental: datum.fundamental,
                totalAge: this.currentYear - datum.manofactureYear,
                avgAge: this.currentYear - datum.manofactureYear,
                avgPot: 0,
                avgDep: 0,
                red04: 0,
                red59: 0,
                red1014: 0,
                red14: 0,
                technicalStateB: 0,
                technicalStateR: 0,
                technicalStateM: 0,
                totalInitialValue: datum.initialValue,
                avgInitialValue: datum.initialValue,
                totalPrice: datum.price,
                avgPrice: datum.price,
              };

              this.data.data.push(newObject);
              targetIndex = this.data.data.length - 1;
            }

            // Range of Age 0-4
            if (
              this.currentYear - datum.manofactureYear >= 0 &&
              this.currentYear - datum.manofactureYear <= 4
            ) {
              this.data.data[targetIndex].red04++;
            }

            // Range of Age 5-9
            if (
              this.currentYear - datum.manofactureYear >= 5 &&
              this.currentYear - datum.manofactureYear <= 9
            ) {
              this.data.data[targetIndex].red59++;
            }

            // Range of Age 10-14
            if (
              this.currentYear - datum.manofactureYear >= 10 &&
              this.currentYear - datum.manofactureYear <= 14
            ) {
              this.data.data[targetIndex].red1014++;
            }

            // Range of Age 14+
            if (this.currentYear - datum.manofactureYear > 14) {
              this.data.data[targetIndex].red14++;
            }

            //Technical State "Bueno"
            if (datum.technicalState.name == 'Bueno') {
              this.data.data[targetIndex].technicalStateB++;
            }

            //Technical State "Regular"
            if (datum.technicalState.name == 'Regular') {
              this.data.data[targetIndex].technicalStateR++;
            }

            //Technical State "Malo"
            if (datum.technicalState.name == 'Malo') {
              this.data.data[targetIndex].technicalStateM++;
            }
          }

          // Calculations
          this.partial = {
            totalPartial: EQUIPMENT_PARTIAL_ROW_CALC_REPORT415(
              this.data.data as IReport415FieldsInterface[],
            ),
            tableTotal: EQUIPMENT_TOTAL_ROW_CALC_REPORT415(
              this.data.data as IReport415FieldsInterface[],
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
        data[EQUIPMENT_TABLE_CONFIG_REPORT415.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[EQUIPMENT_TABLE_CONFIG_REPORT415.groupByField!] as string,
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
        EQUIPMENT_TABLE_CONFIG_REPORT415.groupByField!
      ] == data[EQUIPMENT_TABLE_CONFIG_REPORT415.groupByField!]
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
      fileName: 'aiquip/reporte-415.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.currentDateFormated,
      }
    };

    const filename = `reporte-415-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
