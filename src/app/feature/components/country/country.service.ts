import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map, take } from 'rxjs';
import { GET_ALL_Country } from './country.queries';
import { CREATE_Country } from './country.queries';
import { UPDATE_Country } from './country.queries';
import { REMOVE_Country } from './country.queries';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICountry } from './interfaces/country.interface';
import { ICountryCreate } from './interfaces/country-create.interface';
import { ICountryUpdate } from './interfaces/country-update.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';

@Injectable()
export class CountryService {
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
  ): Observable<IPaginateOutDTO<ICountry>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    return this.getCountrys(page);
  }

  findOneResource(page: IPaginateDTO): Observable<ICountry | undefined> {
    return this.apollo
      .watchQuery({
        query: GET_ALL_Country,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getCountry: IPaginateOutDTO<ICountry>;
            }
          ).getCountry.items[0];
        }),
      );
  }

  getCountrys(page: IPaginateDTO): Observable<IPaginateOutDTO<ICountry>> {
    return this.apollo
      .watchQuery<{ getCountry: IPaginateOutDTO<ICountry> }>({
        query: GET_ALL_Country,
        variables: { page },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return data.data.getCountry;
        }),
      );
  }
  createCountry(item: ICountryCreate): Observable<unknown> {
    return this.apollo.mutate({
      mutation: CREATE_Country,
      variables: { input: item },
    });
  }
  updateCountry(item: ICountryUpdate) {
    return this.apollo
      .mutate({
        mutation: UPDATE_Country,
        variables: { input: item },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(SnackBarMessageEnum.UPDATE_SUCCESSFUL);
          return (
            data.data as {
              updateCountry: ICountry;
            }
          ).updateCountry;
        }),
      );
  }
  deleteCountry(ids: string[]) {
    return this.apollo.mutate({
      mutation: REMOVE_Country,
      variables: { ids },
    });
  }
}
