import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import {
  CREATE_MTP1,
  GET_ALL_MTP1,
  REMOVE_MTP1,
  UPDATE_MTP1,
} from './mtp1.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMtp1 } from './interfaces/mtp1.interface';
import { IMtp1Create } from './interfaces/mtp1-create.interface';
import { IMtp1Update } from './interfaces/mtp1-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class Mtp1Service {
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
  ): Observable<IPaginateOutDTO<IMtp1>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMtp1Plans(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMtp1 | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_MTP1,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              mtp1Plans: IPaginateOutDTO<IMtp1>;
            }
          ).mtp1Plans.items[0];
        }),
      );
  }

  getMtp1Plans(page: IPaginateDTO): Observable<IPaginateOutDTO<IMtp1>> {
    return this.apollo
      .watchQuery<{ mtp1Plans: IPaginateOutDTO<IMtp1> }>({
        query: GET_ALL_MTP1,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.mtp1Plans;
        }),
      );
  }

  createMtp1(mtp1: IMtp1Create): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_MTP1,
      variables: {
        input: mtp1,
      },
    });
  }

  updateMtp1(mtp1: IMtp1Update) {
    return this.apollo
      .mutate({
        mutation: UPDATE_MTP1,
        variables: {
          input: mtp1,
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
          );
          return (
            data.data as {
              updateMtp1: IMtp1;
            }
          ).updateMtp1;
        }),
      );
  }

  deleteMtp1(mtp1Ids: number[]) {
    return this.apollo.mutate({
      mutation: REMOVE_MTP1,
      variables: {
        ids: mtp1Ids,
      },
    });
  }
}
