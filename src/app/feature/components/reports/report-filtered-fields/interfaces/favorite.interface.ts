export interface IFavoriteInterface {
  id?: string;
  default: boolean;
  public: boolean;
  filterBy: any;
  groupBy: any;
  name: string;
}

export type ICreateFavorite = Omit<IFavoriteInterface, 'id'>;

export interface IUpdateFavoriteInterface extends Partial<ICreateFavorite> {
  id: string;
}
