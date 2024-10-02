import {
  AfterContentInit,
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ContentChildren,
  Input,
  OnChanges,
  OnDestroy,
  QueryList,
  SimpleChange,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { of, Subject, switchMap, merge } from 'rxjs';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { IPaginateOutDTO } from '@shared/components/data-grid/component/interface';
import {
  FilterTypeOption,
  MatColumnTableComponent,
  MatErrorDataComponent,
  MatFooterComponent,
  MatOptionTableComponent,
  MatPaginatorDataTableComponent,
  MatSelectFooterCellComponent,
  SelectOptionType,
} from '@shared/components/data-grid-group/component/complementary';
import { SelectionModel } from '@angular/cdk/collections';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { ThemePalette } from '@angular/material/core';
import {
  IColumnFilterData,
  IRow,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid-group/component/interface';
import { AllowedOperation } from '@shared/components/data-grid-group/component/enum/mat-paginator.enum';
import { catchError, debounceTime, startWith, map } from 'rxjs/operators';
import {
  indicatorRotate,
  panelExpandedTrigger,
} from '@shared/components/sidebar/menu-list-item/menu-list-item.animation';

export class Group<T> {
  [key: string]: unknown;

  level = 0;
  parent?: Group<T>;
  expanded = false;
  totalCounts = 0;

  label = '';
  show = '';

  get visible(): boolean {
    return !this.parent || (this.parent.visible && this.parent.expanded);
  }
}

export type RowType<T> = T | Group<T>;

export type GroupByType = { key: string; label: string };

@Component({
  selector: 'ai-complementary',
  templateUrl: './data-grid-group.component.html',
  styleUrl: './data-grid-group.component.scss',
  animations: [indicatorRotate, panelExpandedTrigger],
})
export class DataGridGroupComponent<T extends { id: string }>
  implements OnChanges, AfterViewInit, AfterContentInit, OnDestroy
{
  @Input() verticalLine = false;
  @Input() groupRow = false;
  @Input() serviceData: IServeData<T> = {
    findAllPagination: (): Observable<IPaginateOutDTO<T>> =>
      of({ count: 0, items: [] }),
  };

  @Input() selectColumn = true;
  @Input() selectAvailable = false;
  @Input() selectMultiple = true;
  @ViewChild(MatPaginator) paginator?: MatPaginator;
  @ViewChild(MatSort) sort?: MatSort;
  @ViewChild(MatTable, { static: true }) matTabla?: MatTable<RowType<T>>;

  @ContentChild(MatPaginatorDataTableComponent)
  contentPaginator?: MatPaginatorDataTableComponent;

  @ContentChild(MatErrorDataComponent)
  contentError?: MatErrorDataComponent;

  @ContentChild(MatOptionTableComponent)
  contentOption?: MatOptionTableComponent;

  @ContentChild(MatSelectFooterCellComponent)
  selectFoot?: MatSelectFooterCellComponent;

  @ContentChildren(MatColumnTableComponent)
  contentColumns?: QueryList<MatColumnTableComponent>;

  @ContentChildren(MatFooterComponent)
  contentFooters?: QueryList<MatFooterComponent>;

  displayedColumns: string[] = ['select'];
  displayedFilterColumns: string[] = [];
  dataSource: MatTableDataSource<RowType<T>>;
  selection!: SelectionModel<string>;
  selectionRaw!: SelectionModel<T>;

  resultsLength = 0;
  isLoadingResults = true;
  isRateLimitReached = false;
  dataStructure = new FormGroup({
    filtersState: new FormArray([]),
  });

  /**Paginator variables*/
  pageSizeOptions = [10, 25, 100];
  showFirstLastButtons = true;
  hidePageSize = false;
  colorPaginator: ThemePalette = 'primary';
  colorProgressBar: ThemePalette = 'primary';
  disabledPaginator = false;

  /**GroupBy variable*/
  private _groupByColumns: Map<GroupByType['key'], GroupByType['label']> =
    new Map<GroupByType['key'], GroupByType['label']>();

  private _groupedData: T[] = [];

  private _allData: T[] = [];

  private _reloadSubject: Subject<unknown>;
  private _inputRowVisibility = false;

  private _filterData = [];

  constructor(private cdr: ChangeDetectorRef) {
    this.dataSource = new MatTableDataSource<RowType<T>>([]);
    this._reloadSubject = new Subject<unknown>();
    this.selection = new SelectionModel<string>(true, []);
    this.selectionRaw = new SelectionModel<T>(true, []);
  }

  /** Gets */

  get dataElements(): T[] {
    return this._allData;
  }

  get skip(): number | undefined {
    return this.paginator?.pageSize && this.paginator?.pageIndex
      ? this.paginator?.pageSize * this.paginator?.pageIndex
      : 0;
  }

  get sortFilter(): ISorting | undefined {
    if (this.sort) {
      if (!this.sort.direction) return undefined;
      return {
        selector: this.sort.active,
        desc: this.sort.direction === 'desc',
      };
    }
    return undefined;
  }

  get filtersState(): FormArray {
    return this.dataStructure.get('filtersState') as FormArray;
  }

  get data(): RowType<T>[] {
    return this.dataSource ? this.dataSource.data : [];
  }

  /** Methods to control the data entry row */
  get isInputRowVisibility(): boolean {
    return this._inputRowVisibility;
  }

  get groupByColumns(): Array<GroupByType['key']> {
    return [...this._groupByColumns.keys()];
  }

  get groupByLabels(): Array<GroupByType['label']> {
    return [...this._groupByColumns.values()];
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.selectMultipleOnChanges(changes['selectMultiple']);
  }

  ngAfterContentInit(): void {
    this.buildColumns();
    this.buildOption();
    this.initContentPaginator();
  }

  ngAfterViewInit(): void {
    this.subscriptionServicesServer();
    this.buildCell();
    this.buildFooter();
  }

  ngOnDestroy(): void {
    this._reloadSubject.unsubscribe();
  }

  optionColumn(index: number): string {
    return (this.filtersState.value as IColumnFilterData[])[index]['typeData'];
  }

  resetFilter(id: number): void {
    (this.filtersState.controls[id] as FormGroup).controls[
      'filterData'
    ].setValue('');
    (this.filtersState.controls[id] as FormGroup).controls[
      'filterDataBetween'
    ].setValue('');
    (this.filtersState.controls[id] as FormGroup).controls[
      'optionFilterData'
    ].setValue(this.contentColumns?.toArray()[id].defaultFilter);
  }

  reloadData(): void {
    this._reloadSubject.next(true);
  }

  dataValidFilter(dataColumnFilter: IColumnFilterData): boolean {
    if (dataColumnFilter.typeData === '1') {
      return (
        this.isNumber(dataColumnFilter.filterData) &&
        (dataColumnFilter.filterDataBetween
          ? this.isNumber(dataColumnFilter.filterDataBetween)
          : true)
      );
    }
    return true;
  }

  isNumber(number: string): boolean {
    return !isNaN(+number);
  }

  // Method for put data in filter
  addDataToFilter(key: string, item: any, remove = false) {
    let dataIndex = -1;
    this.displayedColumns.forEach((data, index) => {
      if (data.includes(key) && dataIndex == -1) {
        dataIndex = index - (this.selectColumn ? 1 : 0);
      }
    });
    if (dataIndex >= 0) {
      const tableData = this.filtersState.controls[dataIndex].value;
      this.filtersState.controls[dataIndex].setValue({
        ...tableData,
        filterData: !remove ? item : '',
      });
    }
  }

  getDataFromKeys(key: string[]) {
    const data: { key: string; data: any }[] = new Array<{
      key: string;
      data: any;
    }>();
    this.filtersState.controls.forEach((dat, index) => {
      data.push({
        data: dat.value.filterData,
        key: key[index],
      });
    });
    return data;
  }

  /**The classification by type is:
   * 1- numbers
   * 2- string
   * 3- date
   * 4- select
   */
  getType(type: FilterTypeOption): string {
    if (type.toLowerCase() === 'date') {
      return '3';
    } else if (type.toLowerCase() === 'number') {
      return '1';
    } else if (type.toLowerCase() === 'select') {
      return '4';
    } else {
      return '2';
    }
  }

  getSelectInputValue(
    id: number,
    selectOption: Array<SelectOptionType>,
  ): string {
    const value = (this.filtersState.controls[id] as FormGroup).controls[
      'filterData'
    ].value;

    return selectOption.find((item) => item.value === value)?.name ?? '';
  }

  /** CheckBox methods */

  selectRow(row: T): void {
    if (this.selectAvailable) {
      this.selection.toggle(row.id);
      this.selectionRaw.toggle(row);
    }
  }

  deselectRows(
    ids: string[],
    filterFunction = (id: string, raw: IRow) => id === raw.id,
  ): void {
    if (ids.length === 0) {
      this.selection.clear();
      this.selectionRaw.clear();
      return;
    }
    this.selection.deselect(...ids);
    this.selectionRaw.deselect(
      ...this.selectionRaw.selected.filter((raw: IRow) =>
        ids.some((id) => filterFunction(id, raw)),
      ),
    );
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    // const numRows = this.dataSource.data.length;
    // return numSelected === numRows;
    return numSelected === this.resultsLength;
  }

  /** Whether the number of selected elements matches the total number of rows in actually page. */
  isAllSelectedInActuallyPage(): boolean {
    for (const i of this.data) {
      if (!this.isRowGroup(i) && !this.selection.isSelected(i.id)) {
        return false;
      }
    }
    return true;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
      this.selectionRaw.clear();
      return;
    }

    if (this.isAllSelectedInActuallyPage()) {
      for (const i of this.data) {
        if (this.isRowGroup(i)) continue;
        this.selection.toggle(i.id);
        this.selectionRaw.toggle(i);
      }
      return;
    }
    for (const i of this.data) {
      if (this.isRowGroup(i)) continue;
      this.selection.select(i.id);
      this.selectionRaw.select(i);
    }
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(id?: string): string {
    if (!id) {
      return `header`;
    }
    return `${this.selection.isSelected(id) ? 'deselect' : 'select'} row ${id}`;
  }

  /** GroupBy Methods */
  isRowGroup(row: RowType<T>): row is Group<T> {
    return row instanceof Group;
  }

  isGroup(index: number, item: RowType<T>): boolean {
    return this.isRowGroup(item);
  }

  isNotGroup(index: number, item: RowType<T>): boolean {
    return !this.isRowGroup(item);
  }

  groupHeaderClick(row: Group<T>) {
    row.expanded = !row.expanded;
    this.dataSource.filter = performance.now().toString(); // bug here need to fix
  }

  pushGroupByValues(...values: GroupByType[]) {
    this.actionToManipulateGroupBySet(values, (value) =>
      this._groupByColumns.set(value.key, value.label),
    );
  }

  deleteGroupByValues(...values: GroupByType['key'][]) {
    this.actionToManipulateGroupBySet(
      values.map((key) => ({
        key,
        label: this._groupByColumns.get(key) ?? '',
      })),
      (value) => this._groupByColumns.delete(value.key),
    );
  }

  toggleInputRowVisibility(): void {
    this._inputRowVisibility = !this.isInputRowVisibility;
  }

  showInputRowVisibility(): void {
    this._inputRowVisibility = true;
  }

  hiddenInputRowVisibility(): void {
    this._inputRowVisibility = false;
  }

  // ends

  pageEvent(pageIndex: number): PageEvent | undefined {
    if (this.paginator) {
      return {
        length: this.paginator.length,
        previousPageIndex: this.paginator.pageIndex,
        pageSize: this.paginator.pageSize,
        pageIndex: pageIndex,
      };
    }
    return undefined;
  }

  private buildColumns(): void {
    this.contentColumns?.forEach((column) => {
      this.filtersState.push(
        new FormGroup({
          filterData: new FormControl(column.defaultDataFilter),
          filterDataBetween: new FormControl(''),
          optionFilterData: new FormControl(column.defaultFilter),
          typeData: new FormControl(this.getType(column.type)),
        }),
      );
      this.displayedColumns.push(column.matColumnDef.name);
      if (column.filter) {
        this.displayedFilterColumns.push(column.matColumnDef.name + '-filter');
      }
    });
  }

  private buildOption(): void {
    if (this.contentOption?.matColumnDef.cell) {
      this.displayedColumns.push('option');
    }
  }

  private buildCell(): void {
    this.matTabla?._contentColumnDefs.forEach((column) => {
      this.contentColumns?.forEach((contentColumn) => {
        if (column.name === contentColumn.matColumnDef.name) {
          if (contentColumn.matColumnDef.cell) {
            column.cell = contentColumn.matColumnDef.cell;
          }
          if (contentColumn.matColumnDef.footerCell) {
            column.footerCell = contentColumn.matColumnDef.footerCell;
          }
        } else if (column.name === 'option') {
          if (this.contentOption?.matColumnDef.cell) {
            column.cell = this.contentOption?.matColumnDef.cell;
          }
          if (this.contentOption?.matColumnDef.footerCell) {
            column.footerCell = this.contentOption?.matColumnDef.footerCell;
          }
        } else if (column.name === 'select') {
          if (this.selectFoot?.matColumnDef.footerCell) {
            column.footerCell = this.selectFoot?.matColumnDef.footerCell;
          }
        }
      });
    });
  }

  private buildFooter(): void {
    this.contentFooters?.forEach((contentFooter) => {
      contentFooter.footerCells?.forEach((column) => {
        this.matTabla?.addColumnDef(column.matColumnDef);
      });
      if (contentFooter.matFooterRowDef) {
        this.matTabla?.addFooterRowDef(contentFooter.matFooterRowDef);
      }
    });
  }

  private initContentPaginator() {
    this.pageSizeOptions = this.contentPaginator?.pageSizeOptions || [
      10, 25, 100,
    ];
    this.showFirstLastButtons =
      this.contentPaginator?.showFirstLastButtons || true;
    this.hidePageSize = this.contentPaginator?.hidePageSize || false;
    this.colorPaginator = this.contentPaginator?.color || 'primary';
    this.disabledPaginator = this.contentPaginator?.disabled || false;
    this.colorProgressBar =
      this.contentPaginator?.colorProgressBar || 'primary';
  }

  private decorationFilterData(): ISearchFilter[] {
    const dataDecorate: ISearchFilter[] = [];
    let i = 0;

    this.contentColumns?.forEach((column) => {
      const dataColumnFilter: IColumnFilterData = (
        this.filtersState.value as IColumnFilterData[]
      )[i];

      if (
        column.filter &&
        dataColumnFilter.filterData &&
        this.dataValidFilter(dataColumnFilter) &&
        !(
          dataColumnFilter.optionFilterData.toString() === 'between' &&
          !dataColumnFilter.filterDataBetween
        )
      ) {
        const values = [dataColumnFilter.filterData];
        if (dataColumnFilter.filterDataBetween) {
          dataDecorate.push({
            field: column.matColumnDef.name,
            operation: 'moreThanOrEqual' as AllowedOperation,
            values: values,
          });
          dataDecorate.push({
            field: column.matColumnDef.name,
            operation: 'lessThanOrEqual' as AllowedOperation,
            values: [dataColumnFilter.filterDataBetween],
          });
        } else {
          dataDecorate.push({
            field: column.matColumnDef.name,
            operation: dataColumnFilter.optionFilterData,
            values: values,
          });
        }
      }
      i++;
    });
    return dataDecorate;
  }

  private subscriptionServicesServer(): void {
    /** If the user changes the sort order, reset back to the first page.*/
    this.sort?.sortChange.subscribe(() => {
      if (this.paginator) {
        this.paginator.page.emit(this.pageEvent(0));
      }
      //this.reloadData();
    });
    /** If the user changes the filter dates, reset back to the first page.*/
    this.filtersState.valueChanges.pipe(debounceTime(500)).subscribe(() => {
      if (this.paginator) {
        this.paginator.page.emit(this.pageEvent(0));
      }
      //this.reloadData();
    });

    if (this.sort && this.paginator) {
      merge(
        //this.sort.sortChange,
        this.paginator.page,
        //this.filtersState.valueChanges.pipe(debounceTime(500)),
        this._reloadSubject.asObservable(),
      )
        .pipe(
          startWith({}),
          switchMap((): Observable<IPaginateOutDTO<T> | null> => {
            this.isLoadingResults = true;
            this.cdr.detectChanges();
            return this.serviceData
              .findAllPagination(
                this.skip,
                this.paginator?.pageSize,
                this.sortFilter,
                this.decorationFilterData(),
              )
              .pipe(catchError(() => of(null)));
          }),
          map((data: IPaginateOutDTO<T> | null) => {
            // Flip flag to show-cl that loading has finished.
            this.isLoadingResults = false;
            this.cdr.detectChanges();
            this.isRateLimitReached = data === null;

            if (data === null) {
              return [];
            }
            // Only refresh the result length if there is new data. In case of rate
            // limit errors, we do not want to reset the paginator to zero, as that
            // would prevent users from re-triggering requests.
            this.resultsLength = data.count;
            return data.items;
          }),
        )
        .subscribe(this.manipulationData);
    }
  }

  private manipulationData = (data: T[]) => {
    this._allData = data;
    this.dataSource.data = this.addGroups(this._allData, this.groupByColumns);
    this.dataSource.filterPredicate = this.customFilterPredicate.bind(this);
    this.dataSource.filter = performance.now().toString();
  };

  private selectMultipleOnChanges(change: SimpleChange): void {
    if (change && change.currentValue !== change.firstChange) {
      this.selection = new SelectionModel<string>(
        change.currentValue as boolean,
        this.selection.selected,
      );
      this.selectionRaw = new SelectionModel<T>(
        change.currentValue as boolean,
        this.selectionRaw.selected,
      );
    }
  }

  // Group elements
  private addGroups(
    data: T[],
    groupByColumns: GroupByType['key'][],
  ): RowType<T>[] {
    const rootGroup = new Group<T>();
    rootGroup.expanded = true;
    return this.getSubLevel(data, 0, groupByColumns, rootGroup);
  }

  private getSubLevel(
    data: T[],
    level: number,
    groupByColumns: GroupByType['key'][],
    parent: Group<T>,
  ): RowType<T>[] {
    if (level >= groupByColumns.length) return data;

    // Create new Array Group Unique by current level
    const groups = this.uniqueBy(
      data.map((row: T) => {
        const result = new Group<T>();
        result.level = level + 1;
        result.parent = parent;
        for (let i = 0; i <= level; i++) {
          result[groupByColumns[i]] = this.accessSubProperty(
            row,
            groupByColumns[i],
          );
          result['label'] = this._groupByColumns.get(groupByColumns[i])!;
          console.log(result['label']);
          result['show'] = groupByColumns[i];
        }
        return result;
      }),
    );

    const currentColumn = groupByColumns[level];
    let subGroups: RowType<T>[] = [];
    groups.forEach((group) => {
      const rowsInGroup = data.filter(
        (row) =>
          group[currentColumn] === this.accessSubProperty(row, currentColumn),
      );
      group.totalCounts = rowsInGroup.length;
      const subGroup = this.getSubLevel(
        rowsInGroup,
        level + 1,
        groupByColumns,
        group,
      );
      subGroup.unshift(group);
      subGroups = subGroups.concat(subGroup);
    });
    return subGroups;
  }

  private uniqueBy(a: Group<T>[]): Group<T>[] {
    const seen: { [key: string]: unknown } = {};
    return a.filter((item: Group<T>) => {
      const k = JSON.stringify(item);
      return Object.prototype.hasOwnProperty.call(seen, k)
        ? false
        : (seen[k] = true);
    });
  }

  // below is for grid row grouping
  private customFilterPredicate(data: RowType<T>, filter: string): boolean {
    return this.isRowGroup(data) ? data.visible : this.getDataRowVisible(data);
  }

  private getDataRowVisible(data: T): boolean {
    const groupRows = this.dataSource.data.filter((row) => {
      if (!this.isRowGroup(row)) {
        return false;
      }
      let match = true;
      this.groupByColumns.forEach((column) => {
        if (
          !row[column] ||
          !this.accessSubProperty(data, column) ||
          row[column] !== this.accessSubProperty(data, column)
        ) {
          match = false;
        }
      });
      return match;
    });

    if (groupRows.length === 0) {
      return true;
    }
    const parent = groupRows[0] as Group<T>;
    return parent.visible && parent.expanded;
  }

  private actionToManipulateGroupBySet(
    values: GroupByType[],
    action: (value: GroupByType) => unknown,
  ) {
    for (const value of values) action(value);
    this.manipulationData(this._allData);
  }

  private accessSubProperty(obj: Record<string, any>, key: string): unknown {
    const arrayKey = key.split('.');
    let currentObj = obj;

    for (const prop of arrayKey) {
      if (Object.hasOwn(currentObj, prop)) {
        currentObj = currentObj[prop];
      } else {
        return undefined;
      }
    }

    return currentObj;
  }
}
