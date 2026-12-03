import { InsumoClassification } from './insumo.interface';

export interface IInsumoItemCreate {
  description: string;
  classification: InsumoClassification;
  price: number | null;
  startDate: string | null;
}

export interface IInsumoBatchCreate {
  items: IInsumoItemCreate[];
}


