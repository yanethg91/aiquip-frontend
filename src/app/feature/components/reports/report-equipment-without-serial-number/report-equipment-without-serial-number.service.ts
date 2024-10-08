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
import {
  GET_ALL_EQUIPMENT,
  GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
} from '@feature/components/reports/report-equipment-without-serial-number/report-equipment-without-serial-number.queries';
import { Observable } from 'rxjs/internal/Observable';
import { IEquipmentReportData } from '@feature/components/reports/report-equipment-without-serial-number/auxiliar/report-equipment-without-serial-number.interface';

@Injectable()
export class ReportEquipmentWithoutSerialNumberService {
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

  findAllPaginationByEntities(
    page: IPaginateDTO,
    legalPersonIds: string[] | null,
    includeChilds: boolean | null,
  ): Observable<IPaginateOutDTO<IEquipmentReportData>> {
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
      .watchQuery<{
        findAllEquipmentsByLegalPerson: IPaginateOutDTO<IEquipmentReportData>;
      }>({
        query: GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
        variables: {
          page,
          ids: legalPersonIds || [],
          includeChilds: includeChilds || false,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.findAllEquipmentsByLegalPerson;
        }),
      );
  }
}
