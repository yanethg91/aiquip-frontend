import { Component } from '@angular/core';
import { ITableDataInterface } from '@shared/components/normal-grid/interfaces/table-data.interface';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';

@Component({
  selector: 'ai-list-equipment',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})
export class ListComponent {
  // // Value to group the info
  // lastValueInTable = new Set<string>();
  //
  // // Table Headers
  // tableFields: ITableFields[] = [
  //   {
  //     field: 'id',
  //     label: 'id',
  //     sort: false, // Doesn't work yet
  //     filter: false, // Doesn't work yet
  //     type: 'string', // Doesn't work yet
  //     width: 10,
  //     position: 'left',
  //   },
  //   {
  //     field: 'initialValue',
  //     label: 'initialValue',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'right',
  //   },
  //   {
  //     field: 'depreciationValue',
  //     label: 'depreciationValue',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'right',
  //   },
  //   {
  //     field: 'serie',
  //     label: 'serie',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'left',
  //   },
  //   {
  //     field: 'actualSituation',
  //     label: 'actualSituation',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'left',
  //   },
  //   {
  //     field: 'codReeup',
  //     label: 'codReeup',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'left',
  //   },
  //   {
  //     field: 'entity',
  //     label: 'entity',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'left',
  //   },
  //   {
  //     field: 'ownerEntity',
  //     label: 'ownerEntity',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'left',
  //   },
  //   {
  //     field: 'ownerOrganism',
  //     label: 'ownerOrganism',
  //     sort: false,
  //     filter: false,
  //     type: 'string',
  //     width: 10,
  //     position: 'left',
  //   },
  // ];
  //
  // // Calc row header
  // tableTotal: ITablePartial[] = [
  //   { field: 'initialValueCalc', label: 'initialValue' },
  //   { field: 'depreciationValueCalc', label: 'depreciationValue' },
  //   { field: 'serieCalc', label: 'serieCalc' },
  //   { field: 'actualSituationCalc', label: 'actualSituationCalc' },
  //   { field: 'codReeupCalc', label: 'codReeupCalc' },
  //   { field: 'entityCalc', label: 'entityCalc' },
  //   { field: 'ownerEntityCalc', label: 'ownerEntityCalc' },
  //   { field: 'ownerOrganismCalc', label: 'ownerOrganismCalc' },
  // ];
  //
  // // Table Config
  // tableConfig: Partial<ITableSettings> = {
  //   groupByField: 'entity',
  //   showInitialGroup: true,
  //   showPartialTotal: true,
  //   showFooter: true,
  // };
  //
  // exampleData: ITableDataInterface = {
  //   data: [
  //     // Data to show in table
  //     {
  //       id: 1,
  //       initialValue: 1,
  //       depreciationValue: 2,
  //       serie: '11111',
  //       actualSituation: 'PROD',
  //       codReeup: '12222',
  //       entity: 'azure',
  //       ownerEntity: 'az',
  //       ownerOrganism: 'lol',
  //     },
  //     {
  //       id: 2,
  //       initialValue: 5,
  //       depreciationValue: 10,
  //       serie: '11112',
  //       actualSituation: 'PROD',
  //       codReeup: '12222',
  //       entity: 'azure',
  //       ownerEntity: 'az',
  //       ownerOrganism: 'lol',
  //     },
  //     {
  //       id: 3,
  //       initialValue: 5,
  //       depreciationValue: 10,
  //       serie: '11112',
  //       actualSituation: 'PROD',
  //       codReeup: '12222',
  //       entity: 'azure2',
  //       ownerEntity: 'az',
  //       ownerOrganism: 'lol',
  //     },
  //     {
  //       id: 4,
  //       initialValue: 10,
  //       depreciationValue: 22,
  //       serie: '11112',
  //       actualSituation: 'PROD',
  //       codReeup: '12222',
  //       entity: 'azure2',
  //       ownerEntity: 'az',
  //       ownerOrganism: 'lol',
  //     },
  //   ],
  //   // Partials Calcs in table
  //   totalPartial: {
  //     initialValueCalc: (data) => {
  //       return this.getPartial(data, 'initialValue', 'entity').toString();
  //     },
  //     depreciationValueCalc: (data) => {
  //       return this.getPartial(data, 'depreciationValue', 'entity').toString();
  //     },
  //   },
  //   // Total Clacs Int table. Please use the same name as above and add Total at the end
  //   tableTotal: {
  //     initialValueCalcTotal: () => {
  //       return this.getTotal('initialValue').toString();
  //     },
  //     depreciationValueCalcTotal: () => {
  //       return this.getTotal('depreciationValue').toString();
  //     },
  //   },
  // };
  //
  // // Method to get a specific total value from a column
  // getTotal(field: string) {
  //   let total = 0;
  //   for (const element of this.exampleData.data) {
  //     total += element[field];
  //   }
  //   return total;
  // }
  //
  // // Same as above but use in partial calcs
  // getPartial(data: any, field: string, checkField: string) {
  //   let index = this.exampleData.data.indexOf(data);
  //   let total = 0;
  //   while (
  //     index >= 0 &&
  //     this.exampleData.data[index][checkField] == data[checkField]
  //   ) {
  //     total += this.exampleData.data[index][field];
  //     index--;
  //   }
  //   return total;
  // }
  //
  // // This one will allow you to show the initial row group
  // customHeader(index: number, data: any) {
  //   if (!this.lastValueInTable) {
  //     this.lastValueInTable = new Set<string>();
  //   }
  //   if (!this.lastValueInTable.has(data['entity'] as string)) {
  //     this.lastValueInTable.add(data['entity'] as string);
  //     return true;
  //   } else {
  //     return false;
  //   }
  // }
  //
  // // This one will allow you to show the partials calc in table
  // customTotal = (index: number, data: any) => {
  //   if (!this.lastValueInTable.has(data['entity'] as string)) {
  //     this.lastValueInTable.add(data['entity'] as string);
  //     return false;
  //   } else {
  //     return true;
  //   }
  // };
}
