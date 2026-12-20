import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Province } from './province.queries';
import { CREATE_Province } from './province.queries';
import { UPDATE_Province } from './province.queries';
import { REMOVE_Province } from './province.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IProvince } from './interfaces/province.interface';
import { IProvinceCreate } from './interfaces/province-create.interface';
import { IProvinceUpdate } from './interfaces/province-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class ProvinceService {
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
  ): Observable<IPaginateOutDTO<IProvince>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getProvinces(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IProvince | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Province,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getProvince: IPaginateOutDTO<IProvince>;
            }
          ).getProvince.items[0];
        }),
      );
  }

  getProvinces(page: IPaginateDTO): Observable<IPaginateOutDTO<IProvince>> {
    return this.apollo
      .watchQuery<{ getProvince: IPaginateOutDTO<IProvince> }>({
        query: GET_ALL_Province,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getProvince;
        }),
      );
  }
  createProvince(item: IProvinceCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Province,
      variables: { input: item },
    });
  }
  updateProvince(item: IProvinceUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Province,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateProvince: IProvince;
            }
          ).updateProvince;
        }),
      );
  }
  deleteProvince(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Province,
      variables: { ids },
    });
  }
}
