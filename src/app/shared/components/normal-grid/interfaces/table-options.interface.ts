export interface ITableFields {
  label: string; // Value to show in table header
  field: string; // Value to use in rows
  width: number;
  position: 'right' | 'left' | 'center';
  sort: boolean;
  filter: boolean;
  type: 'string' | 'number';
}

export interface ITablePartial {
  label: string;
  field: string;
  // width: number;
}

export interface ITableSettings {
  showOptionsColumn: boolean; // Doesn't work
  showSelectionColumn: boolean; // Doesn't work
  allowMultipleSelection: boolean; // Doesn't work
  allowSort: boolean; // Doesn't work
  allowFilters: boolean; // Doesn't work
  paginationSize: number[]; // Doesn't work
  optionsLabel: string; // Doesn't work
  groupByField: string; // Label to use in group row
  initialGroupByPreText?: string; // If the group label has a pre text use this option
  partialTotalLabel?: string; // Text To show at the beginning of partial row calc
  showPartialTotal: boolean; // Show partial row calc
  showInitialGroup: boolean; // Show initial row group
  showFooter: boolean; // Show footer
  footerText?: string; // Text To show at the beginning of footer
  stripColor: string;
  stripColorDarkTheme: string;
}
