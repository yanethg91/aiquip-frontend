import { ITableSettings } from '@shared/components/normal-grid/interfaces/table-options.interface';

export const EQUIPMENT_TABLE_CONFIG: Partial<ITableSettings> = {
  groupByField: 'legalPerson',
  showInitialGroup: true,
  showPartialTotal: true,
  showFooter: true,
};
