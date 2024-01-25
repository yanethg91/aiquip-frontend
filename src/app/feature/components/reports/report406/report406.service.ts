import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, take } from 'rxjs';
import { IEquipment } from '@feature/components/inv-eq/interface/equipment.interface';
import { GET_ALL_EQUIPMENT } from '@feature/components/reports/report-motor-without-serial-number/report-motor-without-serial-number.queries';
import { Observable } from 'rxjs/internal/Observable';
import { IReport406Data } from './list/auxiliar/report406-interface';

@Injectable()
export class Report406Service {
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
  ): Observable<IPaginateOutDTO<IReport406Data>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    page.select = [
      {
        key: 'equipment.classifier',
        alias: 'classifier',
      },
      {
        key: 'equipment.code',
        alias: 'code',
      },
    ];

    return this.apollo
      .watchQuery<{ getEquipment: IPaginateOutDTO<IReport406Data> }>({
        query: GET_ALL_EQUIPMENT,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.getEquipment;
        }),
      );
  }
}
