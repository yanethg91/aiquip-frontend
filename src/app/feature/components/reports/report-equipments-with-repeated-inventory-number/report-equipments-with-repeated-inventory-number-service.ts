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
import { Observable } from 'rxjs/internal/Observable';
import { IEquipmentsWithRepeatedInventoryNumberData } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/auxiliar/report-equipments-with-repeated-inventory-number-interface';
import { GET_ALL_EQUIPMENT_WITH_REPEATED_INVENTORY_NUMBER } from '@feature/components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number.queries';

@Injectable()
export class ReportEquipmentWithRepeatedInventoryNumberService {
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
  ): Observable<IPaginateOutDTO<IEquipmentsWithRepeatedInventoryNumberData>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };
    // console.log('yes');
    page.select = [
      {
        key: 'equipment.legalPerson',
        alias: 'legalPerson',
      },
      {
        key: 'equipment.noInventary',
        alias: 'noInventary',
      },
    ];

    return this.apollo
      .watchQuery<{
        getEquipment: IPaginateOutDTO<IEquipmentsWithRepeatedInventoryNumberData>;
      }>({
        query: GET_ALL_EQUIPMENT_WITH_REPEATED_INVENTORY_NUMBER,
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
