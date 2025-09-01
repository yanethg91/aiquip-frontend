import { Component } from '@angular/core';
import { ReportMotorWithoutSerialNumberService } from '@feature/components/reports/report-motor-without-serial-number/report-motor-without-serial-numberservice';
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
  EQUIPMENT_PARTIAL_ROW,
  EQUIPMENT_PARTIAL_ROW_CALC,
  EQUIPMENT_TABLE_FIELDS,
  EQUIPMENT_TOTAL_ROW_CALC,
} from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.auxiliar';
import { EQUIPMENT_TABLE_CONFIG } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.config';
import { EXAMPLE_DATA } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/example.data';
import {
  IEquipmentReportData,
  IEquipmentWithoutSerialInterface,
} from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.interface';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  // Normal Table
  // Value to group the info
  lastValueInTable = new Set<string>();

  // Aqui declaran los headers de la tabla, tengan en cuenta que los headers son bastante personalizables.
  // Para no formar reguero en el codigo principal, pueden usar un archivo con constantes a parte.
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

  currentDate: Date;
  formattedCurrentDate: string;
  private transferData: any = {};

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
      this.data.data as IEquipmentWithoutSerialInterface[],
    ),
    // Total Clacs Int table. Please use the same name as above and add Total at the end
    tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
      this.data.data as IEquipmentWithoutSerialInterface[],
    ),
  };

  constructor(
    private readonly reportService: ReportMotorWithoutSerialNumberService,
    private reportsExportService: ReportsExportService,
  ) {
    this.currentDate = new Date();
    this.formattedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });
    
    this.reportService.findAllPagination(0, -1).subscribe((data) => {
      // Cuando tengan datos en la tabla equipo borren la línea de abajo. Es solo para que vean como queda
      // data.items = EXAMPLE_DATA;

      // Ojo, a la tabla no le van a pasar directamente el data, tienen que transformarlo a como van a mostrar la tabla. Pueden guiarse por los fields que pongan en el table header.
      // Les recomiendo hacer esto en vez de tirar todos los datos ya que les será más dificil acceder a los datos después.
      // Incluso, si es posible, hagan un endpoint en el backend que se encargue de todas las transformaciones que necesitan para pasar los datos limpios al frontend.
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
        });
      }

      // Este paso tengo que mejorarlo, el problema es que se deben actualizar los datos del partial table para realizar los calculos parciales y total si es que lo tienen.
      // ReloadPartial
      this.partial = {
        totalPartial: EQUIPMENT_PARTIAL_ROW_CALC(
          this.data.data as IEquipmentWithoutSerialInterface[],
        ),
        // Total Clacs Int table. Please use the same name as above and add Total at the end
        tableTotal: EQUIPMENT_TOTAL_ROW_CALC(
          this.data.data as IEquipmentWithoutSerialInterface[],
        ),
      };
      console.log(this.data.data);
    });
  }

  // Cuando tengan que agrupar por cabecera, pueden dejar este método tal y como esta. Solo deben tener en cuenta que el EQUIPMENT_TABLE_CONFIG.groupByField hace referencia al campo por el que se agrupa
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

  // En este caso lo mismo que lo anterior, pero este agrupa los calculos de los totales parciales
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
      fileName: 'aiquip/motores-sin-numero-serie.jasper',
      data: {
        fechaGeneracion: this.formattedCurrentDate,
        // Agregar otros parámetros específicos del reporte si los necesita
      }
    };

    const filename = `motores-sin-numero-serie-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
