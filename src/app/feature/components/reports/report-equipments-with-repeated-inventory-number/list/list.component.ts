import { Component } from '@angular/core';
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

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  //System-Date
  currentDate: Date;
  currentDateFormated: string;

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
  ) {
    //Date and format
    this.currentDate = new Date();
    this.currentDateFormated = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });

    //Data
    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      for (const datum of data.items) {
        const existingIndex = this.data.data.findIndex(
          (item: any) => item.noInventary === datum.noInventary,
        );

        if (existingIndex !== -1) {
          this.data.data[existingIndex].count++;
        } else {
          this.data.data.push({
            noInventary: datum.noInventary,
            legalPerson: datum.legalPerson.name,
            count: 1,
          });
        }
      }
      this.partial = {
        totalPartial:
          EQUIPMENT_PARTIAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER(
            this.data.data as IEquipmentsWithRepeatedInventoryNumberInterface[],
          ),
        // Total Clacs Int table. Please use the same name as above and add Total at the end
        tableTotal:
          EQUIPMENT_TOTAL_ROW_CALC_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER(
            this.data.data as IEquipmentsWithRepeatedInventoryNumberInterface[],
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
        data[
          EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER
            .groupByField!
        ] as string,
      )
    ) {
      this.lastValueInTable.add(
        data[
          EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER
            .groupByField!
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
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER
          .groupByField!
      ] ==
      data[
        EQUIPMENT_TABLE_CONFIG_EQUIPMENTS_WITH_REPEATED_INVENTORY_NUMBER
          .groupByField!
      ]
    ) {
      return false;
    } else {
      return true;
    }
  };
}
