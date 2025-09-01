import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-config';

import {
  EQUIPMENT_PARTIAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER,
  EQUIPMENT_PARTIAL_ROW_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER,
  EQUIPMENT_TABLE_FIELDS_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER,
  EQUIPMENT_TOTAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER,
} from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-auxiliar';
import { ReportEquipmentWithRepeatedInventoryNumberService } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number-service';
import { IEquipmentsWithRepeatedInventoryNumberInterface } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-interface';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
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

  //Data
  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] =
    EQUIPMENT_TABLE_FIELDS_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER;

  tableTotal: ITablePartial[] =
    EQUIPMENT_PARTIAL_ROW_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER;

  tableConfig: Partial<ITableSettings> =
    EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial:
      EQUIPMENT_PARTIAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER(
        this.data.data as IEquipmentsWithRepeatedInventoryNumberInterface[],
      ),

    tableTotal:
      EQUIPMENT_TOTAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER(
        this.data.data as IEquipmentsWithRepeatedInventoryNumberInterface[],
      ),
  };

  constructor(
    private readonly reportService: ReportEquipmentWithRepeatedInventoryNumberService,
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
      
      const legalPeopleIds: string[] | null = dataTransfered.legalPersonIds;

      this.getLegalPeopleSelected(dataTransfered);

      return this.reportService
        .findAllPagination(legalPeopleIds)
        .subscribe((data) => {
          const groupedData: {
            [key: string]: { legalPerson: string; count: number }[];
          } = {};
          // const legalPeopleNames: string[] = [];

          for (let i = 0; i < data.length; i++) {
            const datum = data[i];

            if (!groupedData[datum.noInventary]) {
              groupedData[datum.noInventary] = [];
            }

            const existingIndex = groupedData[datum.noInventary].findIndex(
              (item) => item.legalPerson === datum.legalPerson.name,
            );

            if (existingIndex !== -1) {
              groupedData[datum.noInventary][existingIndex].count++;
            } else {
              groupedData[datum.noInventary].push({
                legalPerson: datum.legalPerson.name,
                count: 1,
              });
            }
          }

          this.data.data = [];

          for (const noInventary in groupedData) {
            for (const entry of groupedData[noInventary]) {
              this.data.data.push({
                noInventary: noInventary,
                legalPerson: entry.legalPerson,
                count: entry.count,
              });
            }
          }

          this.partial = {
            totalPartial:
              EQUIPMENT_PARTIAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER(
                this.data
                  .data as IEquipmentsWithRepeatedInventoryNumberInterface[],
              ),

            tableTotal:
              EQUIPMENT_TOTAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER(
                this.data
                  .data as IEquipmentsWithRepeatedInventoryNumberInterface[],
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
        data[
          EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!
        ] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[
          EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!
        ] as string,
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
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!
      ] ==
      data[
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER.groupByField!
      ]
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
      fileName: 'aiquip/equipos-numero-inventario-repetido.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.currentDateFormated,
      }
    };

    const filename = `equipos-numero-inventario-repetido-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
