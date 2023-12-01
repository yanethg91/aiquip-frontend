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
import { IEquipmentReportData } from '@feature/components/reports/report-motor-without-serial-number/list/auxiliar/equipment-without-serial.interface';



@Injectable()
export class ReportEquipWithoutSerialNumberService {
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
  ): Observable<IPaginateOutDTO<IEquipmentReportData>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      searchFields,
      orSearchFields,
    };

    page.select = [
      {
        key: 'equipment.uomPF',
        alias: 'uomPF',
      },
      {
        key: 'equipment.uomW',
        alias: 'uomW',
      },
      {
        key: 'equipment.uomWG',
        alias: 'uomWG',
      },
      {
        key: 'equipment.powerUom',
        alias: 'powerUom',
      },
      {
        key: 'equipment.classifier',
        alias: 'classifier',
      },
      {
        key: 'equipment.currentSituation',
        alias: 'currentSituation',
      },
      {
        key: 'equipment.technicalState',
        alias: 'technicalState',
      },
      {
        key: 'equipment.province',
        alias: 'province',
      },
      {
        key: 'equipment.legalPerson',
        alias: 'legalPerson',
      },
    ];

    
    return this.apollo
      .watchQuery<{ getEquipment: IPaginateOutDTO<IEquipmentReportData> }>({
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
