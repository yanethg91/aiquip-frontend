export interface IGestModels {
  readonly id: string;
  readonly name: string;
  readonly code: string;
  readonly brand?: {
    id: string;
    name: string;
  };
}
