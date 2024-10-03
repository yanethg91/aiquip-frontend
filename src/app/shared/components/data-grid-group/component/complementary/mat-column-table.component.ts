import { Component, Input } from '@angular/core';
import { TFilter } from '@shared/components/data-grid/component/type/filter.type';
import { MatColumnDef } from '@angular/material/table';

export type FilterTypeOption = 'number' | 'string' | 'date' | 'select';
export type SelectOptionType = { name: string; value: string };

@Component({
  selector: 'ai-column-table',
  template: ``,
  styleUrl: '../data-grid-group.component.scss',
})
export class MatColumnTableComponent {
  @Input() title = 'Empty Title';
  @Input() type: FilterTypeOption = 'string';
  @Input() selectOption: Array<SelectOptionType> = [];
  @Input() arrowPosition: 'before' | 'after' = 'after';
  @Input() sort = false;
  @Input() filter = true;
  @Input() defaultFilter: TFilter = 'EQUALS';
  @Input() defaultDataFilter = '';
  @Input() hidden = false;

  @Input() width: string | undefined;
  @Input() minWidth: string | undefined;

  constructor(public matColumnDef: MatColumnDef) {}
}
