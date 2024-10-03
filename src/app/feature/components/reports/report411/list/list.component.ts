import { Component } from '@angular/core';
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
} from '@feature/components/reports/report411/auxiliar/report411-auxiliar';
import { EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG } from '@feature/components/reports/report411/auxiliar/report411-config';
import { Report411Service } from '../report411.service';
import { IReport411FieldsInterface } from '@feature/components/reports/report411/auxiliar/report411-interface';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  //System-Date
  fechaActual: Date;
  fechaFormateada: string;

  lastValueInTable = new Set<string>();
  tableFields: ITableFields[] = EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_FIELDS;
  tableTotal: ITablePartial[] = EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW;
  tableConfig: Partial<ITableSettings> =
    EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [],
  };

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC(
      this.data.data as IReport411FieldsInterface[],
    ),

    tableTotal: EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC(
      this.data.data as IReport411FieldsInterface[],
    ),
  };

  constructor(private readonly reportService: Report411Service) {
    //Date and format
    this.fechaActual = new Date();
    this.fechaFormateada = this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });

    //Data
    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      for (const datum of data.items) {
        this.data.data.push({
          codeEqType: `${datum.classifier.equipmentType.code} / ${datum.classifier.equipmentType.name}`,
          initials: datum.classifier.equipmentType.initials,
          country: datum.classifier.country.name,
          brand: datum.classifier.brand.name,
          model: datum.classifier.model.name,
          count: 1,
          countryCode: datum.classifier.country.code,
          manofactureYear: datum.manofactureYear,
          legalPerson: datum.legalPerson ? datum.legalPerson.name : 'Sin datos',
          depreciation: 'Sin datos',
          entity: 'Sin datos',
          organism: 'Sin datos',
        });
      }
      if (this.data.data.length === 0) {
        this.data.data.push({
          codeEqType: 'Sin datos',
          initials: 'Sin datos',
          country: 'Sin datos',
          brand: 'Sin datos',
          model: 'Sin datos',
          noInventary: 'Sin datos',
          countryCode: 'Sin datos',
          manofactureYear: 'Sin datos',
          legalPerson: 'Sin datos',
          depreciation: 'Sin datos',
          entity: 'Sin datos',
          organism: 'Sin datos',
        });
      }

      this.partial = {
        totalPartial: EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC(
          this.data.data as IReport411FieldsInterface[],
        ),
        tableTotal: EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC(
          this.data.data as IReport411FieldsInterface[],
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
}
