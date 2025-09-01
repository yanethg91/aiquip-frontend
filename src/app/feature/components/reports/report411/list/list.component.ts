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
} from '@feature/components/reports/report411/auxiliar/report411-auxiliar';
import { EQUIPMENT_BY_EQUIPMENT_TYPE_TABLE_CONFIG } from '@feature/components/reports/report411/auxiliar/report411-config';
import { Report411Service } from '../report411.service';
import { IReport411FieldsInterface } from '@feature/components/reports/report411/auxiliar/report411-interface';
import { ActivatedRoute } from '@angular/router';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { IReport411TransformInterface } from '@feature/components/reports/report411/interface/report411-transform.interface';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent implements OnInit {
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

  private transferData: IDataTransferInterface | null = null;

  partial: ITablePartialCalc = {
    totalPartial: EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC(
      this.data.data as IReport411FieldsInterface[],
    ),

    tableTotal: EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC(
      this.data.data as IReport411FieldsInterface[],
    ),
  };

  constructor(
    private readonly reportService: Report411Service,
    private readonly activatedRoute: ActivatedRoute,
    private reportsExportService: ReportsExportService,
  ) {
    //Date and format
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
      const dataTransfered: IDataTransferInterface = JSON.parse(data['state']);
      
      // Guardar los datos de transferencia para usar en la exportación
      this.transferData = dataTransfered;
      
      const page: IPaginateDTO = {
        skip: 0,
        take: -1,
      };

      return this.reportService
        .findAllPaginationByEntities(
          page,
          dataTransfered.legalPersonIds,
          dataTransfered.includeChilds,
        )
        .subscribe((data) => {
          const dataTransformedList: IReport411TransformInterface[] = [];
          for (const datum of data.items) {
            const dataTransf: IReport411TransformInterface = {
              code: datum.classifier.equipmentType.code,
              equipmentType: datum.classifier.equipmentType.name,
              initials: datum.classifier.equipmentType.initials,
              country: datum.classifier.country.name,
              brand: datum.classifier.brand.name,
              model: datum.classifier.model.name,
              fundamental: datum.fundamental,
              uomPF: datum.uomPF ? datum.uomPF.name : 'Sin datos',
              manufacturedYear: datum.manofactureYear,
              province: datum.province.name,
              promAge: 0,
              manufacturedYears: [0],
              provinces: [],
            };
            dataTransformedList.push(dataTransf);
          }

          const groupedTransformedData: IReport411TransformInterface[] =
            this.groupAndCountEquipmentsByProperties(
              dataTransformedList,
              [
                'code',
                'equipmentType',
                'initials',
                'country',
                'brand',
                'model',
              ],
              'province',
              'manufacturedYear',
            );
          const currentYear = new Date().getFullYear();
          for (let i = 0; i < groupedTransformedData.length; i++) {
            const difference: number[] = [];
            for (
              let j = 0;
              j < groupedTransformedData[i].manufacturedYears.length;
              j++
            ) {
              difference.push(
                currentYear - groupedTransformedData[i].manufacturedYears[j],
              );
            }
            let totalSum = 0;
            for (let k = 0; k < difference.length; k++) {
              totalSum += difference[k];
            }
            groupedTransformedData[i].promAge = parseFloat(
              (totalSum / difference.length).toFixed(2),
            );

            groupedTransformedData[i].pri = 0;
            groupedTransformedData[i].art = 0;
            groupedTransformedData[i].hab = 0;
            groupedTransformedData[i].may = 0;
            groupedTransformedData[i].mtz = 0;
            groupedTransformedData[i].cfg = 0;
            groupedTransformedData[i].ssp = 0;
            groupedTransformedData[i].vlc = 0;
            groupedTransformedData[i].cav = 0;
            groupedTransformedData[i].cmg = 0;
            groupedTransformedData[i].ltu = 0;
            groupedTransformedData[i].scu = 0;
            groupedTransformedData[i].hol = 0;
            groupedTransformedData[i].gra = 0;
            groupedTransformedData[i].gtm = 0;
            groupedTransformedData[i].ijv = 0;

            const provinces = groupedTransformedData[i].provinces;
            for (const province of provinces) {
              const name = province.name;
              switch (name) {
                case 'PINAR DEL RIO':
                  groupedTransformedData[i].pri = province.count;
                  break;
                case 'ARTEMISA':
                  groupedTransformedData[i].art = province.count;
                  break;
                case 'LA HABANA':
                  groupedTransformedData[i].hab = province.count;
                  break;
                case 'MAYABEQUE':
                  groupedTransformedData[i].may = province.count;
                  break;
                case 'MATANZAS':
                  groupedTransformedData[i].mtz = province.count;
                  break;
                case 'CIENFUEGOS':
                  groupedTransformedData[i].cfg = province.count;
                  break;
                case 'SANCTI SPIRITUS':
                  groupedTransformedData[i].ssp = province.count;
                  break;
                case 'VILLA CLARA':
                  groupedTransformedData[i].vlc = province.count;
                  break;
                case 'CIEGO DE AVILA':
                  groupedTransformedData[i].cav = province.count;
                  break;
                case 'CAMAGUEY':
                  groupedTransformedData[i].cmg = province.count;
                  break;
                case 'LAS TUNAS':
                  groupedTransformedData[i].ltu = province.count;
                  break;
                case 'SANTIAGO DE CUBA':
                  groupedTransformedData[i].scu = province.count;
                  break;
                case 'GUANTANAMO':
                  groupedTransformedData[i].gtm = province.count;
                  break;
                case 'GRANMA':
                  groupedTransformedData[i].gra = province.count;
                  break;
                default:
                  groupedTransformedData[i].ijv = province.count;
                  break;
              }
            }
          }
          for (const datum of groupedTransformedData) {
            this.data.data.push({
              codeEqType: `${datum.code} / ${datum.equipmentType}`,
              initials: datum.initials,
              country: datum.country,
              brand: datum.brand,
              model: datum.model,
              count: datum.count,
              fundamental: datum.fundamental,
              uomPF: datum.uomPF,
              pri: datum.pri,
              art: datum.art,
              hab: datum.hab,
              may: datum.may,
              mtz: datum.mtz,
              vlc: datum.vlc,
              cfg: datum.cfg,
              ssp: datum.ssp,
              cav: datum.cav,
              cmg: datum.cmg,
              ltu: datum.ltu,
              hol: datum.hol,
              gra: datum.gra,
              scu: datum.scu,
              gtm: datum.gtm,
              ijv: datum.ijv,
              edad: datum.promAge,
            });
          }
          if (this.data.data.length === 0) {
            this.data.data.push({
              codeEqType: 'Sin datos',
              initials: 'Sin datos',
              country: 'Sin datos',
              brand: 'Sin datos',
              model: 'Sin datos',
              count: 'Sin datos',
              uomPF: 'Sin datos',
              fundamental: 'Sin datos',
              pri: 'Sin datos',
              art: 'Sin datos',
              hab: 'Sin datos',
              may: 'Sin datos',
              mtz: 'Sin datos',
              vlc: 'Sin datos',
              cfg: 'Sin datos',
              ssp: 'Sin datos',
              cav: 'Sin datos',
              cmg: 'Sin datos',
              ltu: 'Sin datos',
              hol: 'Sin datos',
              gra: 'Sin datos',
              scu: 'Sin datos',
              gtm: 'Sin datos',
              ijv: 'Sin datos',
              edad: 'Sin datos',
            });
          }

          // for (const datum of data.items) {
          //   this.data.data.push({
          //     codeEqType: `${datum.classifier.equipmentType.code} / ${datum.classifier.equipmentType.name}`,
          //     initials: datum.classifier.equipmentType.initials,
          //     country: datum.classifier.country.name,
          //     brand: datum.classifier.brand.name,
          //     model: datum.classifier.model.name,
          //     count: 1,
          //     countryCode: datum.classifier.country.code,
          //     province: datum.province.name,
          //     manofactureYear: datum.manofactureYear,
          //     legalPerson: datum.legalPerson
          //       ? datum.legalPerson.name
          //       : 'Sin datos',
          //     depreciation: 'Sin datos',
          //     entities: 'Sin datos',
          //     organism: 'Sin datos',
          //     fundamental: datum.fundamental,
          //     uomPF: datum.uomPF ? datum.uomPF.name : 'Sin datos',
          //     pri: 0,
          //     art: 0,
          //     hab: 0,
          //     may: 0,
          //     mtz: 0,
          //     vlc: 0,
          //     cfg: 0,
          //     ssp: 0,
          //     cav: 0,
          //     cmg: 0,
          //     ltu: 0,
          //     hol: 0,
          //     gra: 0,
          //     scu: 0,
          //     gtm: 0,
          //     ijv: 0,
          //     edad: 0,
          //   });
          // }
          // if (this.data.data.length === 0) {
          //   this.data.data.push({
          //     codeEqType: 'Sin datos',
          //     initials: 'Sin datos',
          //     country: 'Sin datos',
          //     brand: 'Sin datos',
          //     model: 'Sin datos',
          //     noInventary: 'Sin datos',
          //     countryCode: 'Sin datos',
          //     manofactureYear: 'Sin datos',
          //     legalPerson: 'Sin datos',
          //     depreciation: 'Sin datos',
          //     entities: 'Sin datos',
          //     organism: 'Sin datos',
          //   });
          // }

          this.partial = {
            totalPartial: EQUIPMENT_BY_EQUIPMENT_TYPE_PARTIAL_ROW_CALC(
              this.data.data as IReport411FieldsInterface[],
            ),
            tableTotal: EQUIPMENT_BY_EQUIPMENT_TYPE_TOTAL_ROW_CALC(
              this.data.data as IReport411FieldsInterface[],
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

  groupAndCountEquipmentsByProperties(
    elements: any[],
    keys: string[],
    provinceKey: string,
    yearKey: string,
  ): any[] {
    const result = elements.reduce((acc, obj) => {
      const key = keys.map((k) => obj[k]).join('|');
      if (!acc[key]) {
        acc[key] = { ...obj, count: 0, provinces: [], manufacturedYears: [] };
        delete acc[key][provinceKey]; // Elimina la propiedad province del objeto
        delete acc[key][yearKey]; // Elimina la propiedad manufacturedYear del objeto
      }
      const province = acc[key].provinces.find(
        (p: { name: any }) => p.name === obj[provinceKey],
      );
      if (province) {
        province.count++;
      } else {
        acc[key].provinces.push({ name: obj[provinceKey], count: 1 });
      }
      acc[key].count++;
      if (!acc[key].manufacturedYears.includes(obj[yearKey])) {
        acc[key].manufacturedYears.push(obj[yearKey]);
      }
      return acc;
    }, {});

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return Object.values(result);
  }

  /**
   * Exporta el reporte actual a Excel
   */
  exportToExcel(): void {
    if (!this.transferData) {
      alert('No hay datos para exportar');
      return;
    }

    const reportData = {
      fileName: 'aiquip/reporte-411.jasper',
      data: {
        legalPersonIds: this.transferData.legalPersonIds,
        includeChilds: this.transferData.includeChilds,
        fechaGeneracion: this.fechaFormateada,
      }
    };

    const filename = `reporte-411-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
