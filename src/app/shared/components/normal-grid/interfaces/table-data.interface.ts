export interface ITableDataInterface {
  data: any[];
  totalPartial: ITotalFunction;
  tableTotal: ITotalFunction;
}

export interface ITotalFunction {
  [key: string]: (data?: any) => string;
}
