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
import { GET_ALL_EQUIPMENT } from '@feature/components/reports/report-equip-by-osde/report-equip-by-osde.queries';
import { Observable } from 'rxjs/internal/Observable';
import { IEquipmentReportData } from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.interface';

@Injectable()
export class ReportEquipByOsdeService {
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
    console.log('yes');
    page.select = [
      {
        key: 'equipment.legalPerson',
        alias: 'legalPerson',
      },
      {
        key: 'equipment.classifier',
        alias: 'classifier',
      },
      {
        key: 'classifier.equipmentType',
        alias: 'equipmentType',
      },
      {
        key: 'classifier.country',
        alias: 'country',
      },
      {
        key: 'classifier.brand',
        alias: 'brand',
      },
      {
        key: 'classifier.model',
        alias: 'model',
      },
      {
        key: 'equipment.currentSituation',
        alias: 'currentSituation',
      },
      {
        key: 'equipment.technicalState',
        alias: 'technicalState',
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

  findAllEquipmentsOnlyBySelectedOsdes(
    page: IPaginateDTO,
    osdeIds: string[] | null | undefined,
  ) {}

  findAllEquipmentsBySelectedOsdesAndEntities(
    page: IPaginateDTO,
    osdeIds: string[] | null | undefined,
    entityIds: string[] | null | undefined,
  ) {}

  findAllEquipments(
    page: IPaginateDTO,
    osdeIds: string[] | null | undefined,
    entityIds: string[] | null | undefined,
    includeChilds: boolean | null,
  ) {}
}
