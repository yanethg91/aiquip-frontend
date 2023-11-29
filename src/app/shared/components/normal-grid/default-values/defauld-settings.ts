import { ITableSettings } from '../interfaces/table-options.interface';

export const DEFAULT_NORMAL_GRID_SETTINGS: ITableSettings = {
  allowFilters: false,
  allowMultipleSelection: false,
  allowSort: false,
  paginationSize: [5, 10, 15],
  showOptionsColumn: false,
  showSelectionColumn: false,
  optionsLabel: 'Opciones',
  showPartialTotal: false,
  showInitialGroup: false,
  groupByField: 'id',
  showFooter: false,
  stripColor: '#DCDCDC',
  stripColorDarkTheme: '#555555',
};
