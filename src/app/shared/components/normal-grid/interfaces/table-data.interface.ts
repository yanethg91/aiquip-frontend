export interface ITableDataInterface {
  data: any;

}

export interface ITotalFunction {
  [key: string]: (data?: any) => string;
}

export interface ITablePartialCalc {
  totalPartial: ITotalFunction;
  tableTotal: ITotalFunction;
}
