import {Component} from '@angular/core';
import {
  ReportMotorWithoutSerialNumberService
} from "@feature/components/reports/report-motor-without-serial-number/report-motor-without-serial-numberservice";
import {
  ITableFields,
  ITablePartial,
  ITableSettings
} from "@shared/components/normal-grid/interfaces/table-options.interface";
import {ITableDataInterface, ITablePartialCalc} from "@shared/components/normal-grid/interfaces/table-data.interface";
import {
  EQUIPMENT_PARTIAL_ROW, EQUIPMENT_PARTIAL_ROW_CALC,
  EQUIPMENT_TABLE_FIELDS, EQUIPMENT_TOTAL_ROW_CALC
} from "@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.auxiliar";
import {
  EQUIPMENT_TABLE_CONFIG
} from "@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.config";
import {EXAMPLE_DATA} from "@feature/components/reports/report-motor-without-serial-number/list/auxiliar/example.data";
import {
  IEquipmentReportData, IEquipmentWithoutSerialInterface
} from "@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.interface";

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {

  // Normal Table
  // Value to group the info
  lastValueInTable = new Set<string>();

  // Table Headers
  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;

  // Calc row header
  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;

  // Table Config
  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [
      // Data to show in table

    ],
    // Partials Calcs in table

  };

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(this.data.data),
    // Total Clacs Int table. Please use the same name as above and add Total at the end
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(this.data.data),
  }

  constructor(private readonly reportService: ReportMotorWithoutSerialNumberService) {
    this.reportService.findAllPagination(0, -1).subscribe(data => {
      // Datos de ejemplo. La Bd la tengo vacia Simplemente borren esto y ya
      data.items = EXAMPLE_DATA;

      for (const datum of data.items) {
        this.data.data.push({
          code: `${datum.sNumber} / ${datum.equipmentType}`,
          noInventary: datum.noInventary,
          sNumber: datum.sNumber,
          country: datum.province,
          brand: datum.brand,
          brandModelE: datum.brandModelE,
          technicalState: datum.technicalState,
          currentSituation: datum.currentSituation,
          legalPerson: datum.legalPerson,
        })
      }

      // ReloadPartial
      this.partial = {
        totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(this.data.data),
        // Total Clacs Int table. Please use the same name as above and add Total at the end
        tableTotal: EQUIPMENT_TOTAL_ROW_CALC(this.data.data),
      }
      console.log(this.data.data)
    })
  }

  // This one will allow you to show the initial row group
  customHeader(index: number, data: any) {
    if (!this.lastValueInTable) {
      this.lastValueInTable = new Set<string>();
    }
    if (!this.lastValueInTable.has(data[EQUIPMENT_TABLE_CONFIG.groupByField!] as string)) {
      this.lastValueInTable.add(data[EQUIPMENT_TABLE_CONFIG.groupByField!] as string);
      return true;
    } else {
      return false;
    }
  }

  // This one will allow you to show the partials calc in table
  customTotal = (index: number, data: any) => {

    if(this.data.data[index + 1] == undefined){
      return true;
    }
    if( this.data.data[index + 1][EQUIPMENT_TABLE_CONFIG.groupByField!] == data[EQUIPMENT_TABLE_CONFIG.groupByField!]){
      return false;
    } else {
      return  true;
    }
  };


}
