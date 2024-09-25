export interface IShowColumnsInterface {
  [key: string]: IColumnsInterface;
}

export interface IColumnsInterface {
  header: string;
  display: boolean;
  defaultFilter: string;
}
