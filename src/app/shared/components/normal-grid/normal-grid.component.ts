import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import {
  ITableFields,
  ITablePartial,
  ITableSettings,
} from '@shared/components/normal-grid/interfaces/table-options.interface';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Subject, takeUntil } from 'rxjs';
import { DEFAULT_NORMAL_GRID_SETTINGS } from '@shared/components/normal-grid/default-values/defauld-settings';
import { MatTableDataSource } from '@angular/material/table';
import {ITableDataInterface, ITablePartialCalc} from '@shared/components/normal-grid/interfaces/table-data.interface';

@Component({
  selector: 'ai-normal-grid',
  templateUrl: './normal-grid.component.html',
  styleUrls: ['./normal-grid.component.scss'],
})
export class NormalGridComponent implements AfterViewInit, OnDestroy, OnInit {
  // DATA for component
  @Input() data!: ITableDataInterface;
  @Input() partial?: ITablePartialCalc;
  // @Input() dataService! : any;
  // @Input() showOptions: boolean = false;
  // @Input() selection: boolean = false;
  // @Input() multiSelection: boolean = true;
  // @Input() sortOption: boolean = true;
  @Input() tableSettings: Partial<ITableSettings> =
    DEFAULT_NORMAL_GRID_SETTINGS;

  // Headers
  @Input() tableFields: ITableFields[] = [];
  @Input() tableTotal: ITablePartial[] = [];
  // Theme
  theme = localStorage.getItem('theme');

  // Table footer
  tableFooter: ITablePartial[] = [];

  // Set Data
  lastValueInTable = new Set<string>(['test']);

  // Unsub
  unSub$: Subject<void> = new Subject();

  // DisplayColumns
  displayColumn: string[] = [];
  displaySecondColumn: string[] = [];
  displayTotalColumn: string[] = ['title'];
  displayFooterColumn: string[] = ['footer'];
  filterColumn: string[] = [];

  // Default Settings
  defaultSettings = DEFAULT_NORMAL_GRID_SETTINGS;

  // Filter
  filterValues: any = {};

  // Load table
  loadTable = false;

  // Table variables
  dataSource: MatTableDataSource<any> = new MatTableDataSource<any>([]);

  // Show Table
  showTable = false;

  // Functions on options
  // @Input() editFunction!: (id: string) => void;
  // @Input() deleteFunction!: (id: string) => void;
  // @Input() createFunction!: () => void;

  constructor() {}

  @Input() customTotal: (index: number, data: any) => boolean = () => false;
  @Input() customHeader: (index: number, data: any) => boolean = () => false;

  // Table parts
  // @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    if (this.tableSettings.groupByField) {
      const field: string = this.tableSettings.groupByField!;
      this.data.data = this.data.data.sort((a: any, b: any) => {
        if (
          a[field] >
          b[field]
        ) {
          return 1;
        } else {
          return -1;
        }
      });
    }

    this.defaultSettings = this.updateDefaultOptions(
      this.defaultSettings,
      this.tableSettings,
    );
    this.createHeaderLabel();
    this.loadTable = true;
  }

  ngOnDestroy(): void {
    this.unSub$.next();
    this.unSub$.complete();
  }

  updateDefaultOptions(
    defaultOp: ITableSettings,
    userOp: Partial<ITableSettings>,
  ) {
    return { ...defaultOp, ...userOp };
  }

  ngAfterViewInit(): void {
    // this.dataSource.paginator = this.paginator;
    // this.dataSource.sort = this.sort;
    // this.dataSource.filterPredicate = this.createCustomFilter();
    this.showTable = true;
  }

  createHeaderLabel() {
    this.displayColumn = this.tableFields.map((options) => options.field);

    const secCol = this.displayColumn.filter((val, index) => index != 1);

    this.displaySecondColumn.push('total', ...secCol);

    if (!this.tableTotal && this.tableSettings.showPartialTotal) {
      this.tableSettings.showPartialTotal = false;
    } else {
      this.displayTotalColumn.push(
        ...this.tableTotal.map((options) => options.field),
      );
    }

    if (!this.tableTotal && this.tableSettings.showFooter) {
      this.tableSettings.showFooter = false;
    } else {
      this.tableFooter = this.tableTotal.map((data) => {
        return {
          field: data.field + 'Total',
          label: data.label,
        };
      });

      this.displayFooterColumn.push(
        ...this.tableTotal.map((options) => options.field + 'Total'),
      );
    }

    this.defaultSettings.showOptionsColumn &&
      this.displayColumn.push('options');

    this.defaultSettings.showSelectionColumn &&
      this.defaultSettings.allowMultipleSelection &&
      this.displayColumn.unshift('select');
  }

  // createCustomFilter() {
  //   return (source: any, filterValue: string) => {
  //     let valueFromSource = '';
  //
  //     const searchValues = JSON.parse(filterValue);
  //
  //     let haveFilterValues = false;
  //
  //     let finalValue = false;
  //
  //     for (const key in searchValues) {
  //       if (Object.prototype.hasOwnProperty.call(searchValues, key)) {
  //         if (searchValues[key] !== '') {
  //           haveFilterValues = true;
  //         } else {
  //           delete searchValues[key];
  //         }
  //       }
  //     }
  //
  //     if (haveFilterValues) {
  //       for (const key in searchValues) {
  //         if (Object.prototype.hasOwnProperty.call(searchValues, key)) {
  //           valueFromSource = source[key] && `${source[key]}`;
  //
  //
  //           if (
  //             valueFromSource
  //               .trim()
  //               .toLocaleLowerCase()
  //               .indexOf(searchValues[key] as string) !== -1
  //           ) {
  //             finalValue = true;
  //           } else {
  //             finalValue = false;
  //           }
  //         }
  //       }
  //       return finalValue;
  //     } else return true;
  //   };
  // }

  executeFilter(event: any, field: string) {
    const value = (event as HTMLInputElement).value; // GET THE VALUE

    this.filterValues[field] = value.trim().toLowerCase(); // CREATE A FILTER OBJECT

    this.dataSource.filter = JSON.stringify(this.filterValues); // CONVERT THE OBJECT TO JSON
  }

  disableSort(mainCriteria: boolean, secondCriteria: boolean) {
    return mainCriteria ? !secondCriteria : true;
  }
}
