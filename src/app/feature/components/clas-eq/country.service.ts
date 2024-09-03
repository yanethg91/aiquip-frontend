import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IFindOneResourceService } from '@shared/interfaces/find-one-resource-service.interface';
import { Apollo } from 'apollo-angular';
import { map, Observable, take } from 'rxjs';
import {
  FIND_ALL_PAGINATION_COUNTRY,
  FIND_ONE_BY_ID_COUNTRY,
  GET_COUNTRY_CODE_BY_NAME,
} from './country.queries';
import { ICountry } from './interface/country.interface';
import { ApolloQueryResult } from '@apollo/client';

@Injectable()
export class CountryService
  implements IServeData<ICountry>, IFindOneResourceService
{
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<ICountry>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      searchFields,
      orSearchFields,
    };

    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_COUNTRY,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getCountry: IPaginateOutDTO<ICountry>;
            }
          ).getCountry;
        }),
      );
  }

  findOneById(id: string) {
    return this.apollo
      .watchQuery({
        query: FIND_ONE_BY_ID_COUNTRY,
        variables: {
          id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOne: ICountry;
            }
          ).findOne;
        }),
      );
  }

  findOneResource(page: IPaginateDTO): Observable<ICountry | undefined> {
    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_COUNTRY,
        variables: {
          page,
        },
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

  getCountryCodeByName(name: string): Observable<string> {
    return this.apollo
      .watchQuery<{ getCountryCodeByName: string }>({
        query: GET_COUNTRY_CODE_BY_NAME,
        variables: {
          name: name,
        },
      })
      .valueChanges.pipe(
        map(
          (result: ApolloQueryResult<{ getCountryCodeByName: string }>) =>
            result.data.getCountryCodeByName,
        ),
      );
  }
}
