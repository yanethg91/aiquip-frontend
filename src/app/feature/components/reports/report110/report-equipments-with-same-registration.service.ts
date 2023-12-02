import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map } from 'rxjs';
import { GET_ALL_EQUIPMENT } from '@feature/components/reports/report110/report-equipments-with-same-registration.queries';
import { Observable } from 'rxjs/internal/Observable';
import {
  IEquipmentReportData,
  IEquipmentWSR,
} from '@feature/components/reports/report110/list/auxiliar/equipment-with-same-registration.interface';

@Injectable()
export class ReportEquipmentsWithSameRegistrationService {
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
  ): Observable<IPaginateOutDTO<IEquipmentWSR>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    page.select = [
      {
        key: 'equipment.legalPerson',
        alias: 'legalPerson',
      },
    ];

    return this.apollo
      .watchQuery<{ getEquipment: IPaginateOutDTO<IEquipmentWSR> }>({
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
