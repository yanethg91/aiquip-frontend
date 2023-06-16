// @Autor:Gianni Martinez
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  ISearchFilter,
  ISorting,
  IPaginateOutDTO,
  IServeData,
  IPaginateDTO,
} from '@shared/components/data-grid/component/interface';

import { delay, map, of, take } from 'rxjs';
import { IGestModels } from './interfaces/gest-models.interface';
import {
  CREATE_MODEL,
  GET_ALL_BRANDS,
  // CREATE_EQUIP_TYPES,
  // GET_ALL_EQUIPMENT_GROUP,
  // GET_ALL_EQUIPMENT_TYPE,
  // GET_ALL_EQUIPMENT_TYPE_WITHOUT_EQUIP_GROUP,
  GET_ALL_MODELS,
  REMOVE_MODEL,
  UPDATE_MODEL,
  // REMOVE_EQUIP_TYPES,
  // UPDATE_EQUIP_TYPES,
} from './gest-models.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IBrand } from '../brands/interfaces/brands.interface';
import { IGestModelsCreate } from './interfaces/gest-models-create.interface';
import { IGestModelsUpdate } from './interfaces/gest-models-update.interface';
// import { IEqGroups } from '../eq-groups/interfaces/eq-groups.interface';
// import { IEquipTypeCreate } from './interfaces/gest-models-create.interface';
// import { IEquipTypesUpdate } from './interfaces/gest-models-update.interface';

// const fakeData: IGestModels[] = [
//   {
//     id: '1',
//     name: 'Equipo #1',
//     code: '1',
//     initials: 'D1',
//     equipmentGroup: 'Uno ahí',
//   },
//   {
//     id: '2',
//     name: 'Equipo #2',
//     code: '2',
//     initials: 'E2',
//     equipmentGroup: 'Uno allá',
//   },
//   {
//     id: '3',
//     name: 'Equipo #3',
//     code: '3',
//     initials: 'C3',
//     equipmentGroup: 'Uno aquí',
//   },
// ];

@Injectable()
export class GestModelsService implements IServeData<IGestModels> {
  equipsGroup = ['Marítimo', 'Construcción', 'Transporte'];
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService
  ) {}

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[]
  ): Observable<IPaginateOutDTO<IGestModels>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
      select: [{ key: 'model.brand', alias: 'brand' }],
    };
    return this.getModesls(page);
  }

  // findOneResource(page: IPaginateDTO): Observable<IEquipTypes | undefined> {
  //   return this.apollo
  //     .watchQuery({
  //       query: GET_ALL_EQUIPMENT_TYPE_WITHOUT_EQUIP_GROUP,
  //       variables: {
  //         page,
  //       },
  //     })
  //     .valueChanges.pipe(
  //       take(1),
  //       map((data) => {
  //         return (
  //           data.data as {
  //             getEquipmentType: IPaginateOutDTO<IEquipTypes>;
  //           }
  //         ).getEquipmentType.items[0];
  //       })
  //     );
  // }

  getModesls(page: IPaginateDTO): Observable<IPaginateOutDTO<IGestModels>> {
    return this.apollo
      .watchQuery<{ getModel: IPaginateOutDTO<IGestModels> }>({
        query: GET_ALL_MODELS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getModel;
        })
      );
  }

  getBrands(page: IPaginateDTO): Observable<IPaginateOutDTO<IBrand>> {
    return this.apollo
      .watchQuery<{ getBrand: IPaginateOutDTO<IBrand> }>({
        query: GET_ALL_BRANDS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getBrand;
        })
      );
  }

  createModels(model: IGestModelsCreate): Observable<unknown> {
    console.log('Este es el objeto', model);
    return this.apollo.mutate({
      mutation: CREATE_MODEL,
      variables: {
        input: model,
      },
    });
  }

  updateModels(model: IGestModelsUpdate): Observable<unknown> {
    console.log('Este es el objeto a actualizar', model);
    return this.apollo.mutate({
      mutation: UPDATE_MODEL,
      variables: {
        input: model,
      },
    });
  }

  deleteModel(modelIds: string[]) {
    console.log('Estos son los ids a eliminar', modelIds);
    return this.apollo.mutate({
      mutation: REMOVE_MODEL,
      variables: {
        ids: modelIds,
      },
    });
  }
}
