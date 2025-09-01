import { Component } from '@angular/core';
import {
  EQUIPMENT_PARTIAL_ROW,
  EQUIPMENT_PARTIAL_ROW_CALC,
  EQUIPMENT_TABLE_FIELDS,
  EQUIPMENT_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-107/list/auxiliar/equipment-without-serial.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-107/list/auxiliar/equipment-without-serial.config';
import { IEquipmentReportData } from '@feature/components/reports/report-107/list/auxiliar/equipment-without-serial.interface';
import { ReportEquipWithoutSerialNumberService } from '@feature/components/reports/report-107/report-equip-without-serial-numberservice';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  lastValueInTable = new Set<string>();

  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;

  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;

  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: any = {};

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IEquipmentReportData[],
    ),
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IEquipmentReportData[],
    ),
  };

  constructor(
    private readonly reportService: ReportEquipWithoutSerialNumberService,
    private reportsExportService: ReportsExportService,
  ) {
    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      for (const datum of data.items) {
        if (datum.sNumber == null) {
          this.data.data.push({
            code: `${datum.classifier.code} / ${datum.classifier.equipmentType.name}`,
            noInventary: datum.noInventary,
            sNumber: datum.sNumber,
            country: datum.classifier.country.name,
            brand: datum.classifier.brand.name,
            brandModelE: datum.brandModelE,
            technicalState: datum.technicalState.name,
            currentSituation: datum.currentSituation.name,
            legalPerson: datum.legalPerson.name,
          });
        }
      }

      if (this.data.data.length === 0) {
        this.data.data.push({
          code: 'Sin datos',
          noInventary: 'Sin datos',
          sNumber: 'Sin datos',
          country: 'Sin datos',
          brand: 'Sin datos',
          brandModelE: 'Sin datos',
          technicalState: 'Sin datos',
          currentSituation: 'Sin datos',
          legalPerson: 'Sin datos',
        });
      }

      this.partial = {
        totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
          this.data.data as IEquipmentReportData[],
        ),

        tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
          this.data.data as IEquipmentReportData[],
        ),
      };
    });
  }

  customHeader(index: number, data: any) {
    if (!this.lastValueInTable) {
      this.lastValueInTable = new Set<string>();
    }
    if (
      !this.lastValueInTable.has(
        data[EQUIPMENT_TABLE_CONFIG.groupByField!] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[EQUIPMENT_TABLE_CONFIG.groupByField!] as string,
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
      this.data.data[index + 1][EQUIPMENT_TABLE_CONFIG.groupByField!] ==
      data[EQUIPMENT_TABLE_CONFIG.groupByField!]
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
    const reportData = {
      fileName: 'aiquip/reporte-107.jasper',
      data: {
        fechaGeneracion: new Date().toLocaleDateString(),
        // Agregar otros parámetros específicos del reporte si los necesita
      }
    };

    const filename = `reporte-107-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
