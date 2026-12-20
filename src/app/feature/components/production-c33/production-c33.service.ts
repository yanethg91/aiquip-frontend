import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { GET_ALL_ProductionC33 } from './production-c33.queries';
import { CREATE_CreateProductionC33 } from './production-c33.queries';
import { UPDATE_UpdateProductionC33 } from './production-c33.queries';
import { REMOVE_DeleteProductionC33 } from './production-c33.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IProductionC33 } from './interfaces/production-c33.interface';
import { IProductionC33Create } from './interfaces/production-c33-create.interface';
import { IProductionC33Update } from './interfaces/production-c33-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';

@Injectable()
export class ProductionC33Service {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IProductionC33>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getProductionC33s(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IProductionC33 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_ProductionC33,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              productionC33Records: IPaginateOutDTO<IProductionC33>;
            }
          ).productionC33Records.items[0];
        }),
      );
  }

  getProductionC33s(page: IPaginateDTO): Observable<IPaginateOutDTO<IProductionC33>> {
    return this.apollo
      .watchQuery<{ productionC33Records: IPaginateOutDTO<IProductionC33> }>({
        query: GET_ALL_ProductionC33,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.productionC33Records;
        }),
      );
  }

  createProductionC33(item: IProductionC33Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_CreateProductionC33,
      variables: { input: item },
    });
  }

  updateProductionC33(item: IProductionC33Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_UpdateProductionC33,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar('Actualizado exitosamente');
          return (
            data.data as {
              updateProductionC33: IProductionC33;
            }
          ).updateProductionC33;
        }),
      );
  }

  deleteProductionC33(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_DeleteProductionC33,
      variables: { ids },
    });
  }
}
