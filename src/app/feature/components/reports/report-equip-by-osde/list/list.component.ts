import { Component, OnInit } from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import {
  EQUIPMENT_PARTIAL_ROW,
  EQUIPMENT_PARTIAL_ROW_CALC,
  EQUIPMENT_TABLE_FIELDS,
  EQUIPMENT_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.config';
import {
  ITableDataInterface,
  ITablePartialCalc,
} from '@shared/components/normal-grid/interfaces/table-data.interface';
import { IReportEquipByOsde } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.interface';
import { ReportEquipByOsdeService } from '@feature/components/reports/report-equip-by-osde/report-equip-by-osde.service';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
  fechaActual: Date;
  fechaFormateada: string;

  lastValueInTable = new Set<string>();

  tableFields: ITableFields[] = EQUIPMENT_TABLE_FIELDS;

  tableTotal: ITablePartial[] = EQUIPMENT_PARTIAL_ROW;

  tableConfig: Partial<ITableSettings> = EQUIPMENT_TABLE_CONFIG;

  data: ITableDataInterface = {
    data: [],
  };

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IReportEquipByOsde[],
    ),
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IReportEquipByOsde[],
    ),
  };

  constructor(
    private readonly reportService: ReportEquipByOsdeService,
    private readonly activatedRoute: ActivatedRoute,
    private reportsExportService: ReportsExportService,
  ) {
    this.fechaActual = new Date();
    this.fechaFormateada = this.fechaActual.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((data) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const dataTranfered: IDataTransferInterface = JSON.parse(data['state']);
      console.log('Datos transferidos desde el filtro: ', dataTranfered);
      
      // Guardar los datos de transferencia para usar en la exportación
      this.transferData = dataTranfered;

      const entitiesFullList: string[] = [];
      if (dataTranfered.organismIds && dataTranfered.organismIds.length > 0) {
        for (const dataElement of dataTranfered.organismIds) {
          entitiesFullList.push(dataElement);
        }
      }
      if (
        dataTranfered.legalPersonIds &&
        dataTranfered.legalPersonIds.length > 0
      ) {
        for (const dataTranferedElement of dataTranfered.legalPersonIds) {
          entitiesFullList.push(dataTranferedElement);
        }
      }

      return this.reportService
        .findAllLegalPersonEquipmentsCount(
          entitiesFullList,
          dataTranfered.includeChilds,
        )
        .subscribe((datum) => {
          console.log('Entidades y equipos del backend: ', datum);

          for (let j = 0; j < datum.length; j++) {
            this.data.data.push({
              organism: datum[j].parentName ?? 'Sin padre',
              legalPerson: datum[j].name,
              count: datum[j].equipmentCount,
            });
          }
          this.partial = {
            totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
              this.data.data as IReportEquipByOsde[],
            ),
            // Total Clacs Int table. Please use the same name as above and add Total at the end
            tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
              this.data.data as IReportEquipByOsde[],
            ),
          };
        });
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
    if (!this.transferData) {
      alert('No hay datos para exportar');
      return;
    }

    const reportData = {
      fileName: 'aiquip/reporte-equipo-por-osde.jasper',
      data: {
        organismIds: this.transferData.organismIds,
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.fechaFormateada,
      }
    };

    const filename = `reporte-equipo-por-osde-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
