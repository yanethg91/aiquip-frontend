import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Municipality } from './municipality.queries';
import { CREATE_Municipality } from './municipality.queries';
import { UPDATE_Municipality } from './municipality.queries';
import { REMOVE_Municipality } from './municipality.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IMunicipality } from './interfaces/municipality.interface';
import { IMunicipalityCreate } from './interfaces/municipality-create.interface';
import { IMunicipalityUpdate } from './interfaces/municipality-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class MunicipalityService {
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
  ): Observable<IPaginateOutDTO<IMunicipality>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getMunicipalitys(page);
  }

  findOneResource(page: IPaginateDTO): Observable<IMunicipality | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Municipality,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              municipality: IPaginateOutDTO<IMunicipality>;
            }
          ).municipality.items[0];
        }),
      );
  }

  getMunicipalitys(page: IPaginateDTO): Observable<IPaginateOutDTO<IMunicipality>> {
    return this.apollo
      .watchQuery<{ municipality: IPaginateOutDTO<IMunicipality> }>({
        query: GET_ALL_Municipality,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.municipality;
        }),
      );
  }
  createMunicipality(item: IMunicipalityCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Municipality,
      variables: { input: item },
    });
  }
  updateMunicipality(item: IMunicipalityUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Municipality,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateMunicipality: IMunicipality;
            }
          ).updateMunicipality;
        }),
      );
  }
  deleteMunicipality(ids: (string | number)[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Municipality,
      variables: { ids },
    });
  }
}
