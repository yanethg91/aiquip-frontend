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
import { GET_LEGAL_PERSONS_EQUIPMENTS_COUNT } from '@feature/components/reports/report-equip-by-osde/report-equip-by-osde.queries';
import {
  IEquipmentReportData,
  ILegalPersonEquipmentCountInterface,
} from '@feature/components/reports/report-equip-by-osde/auxiliar/report-equip-by-osde.interface';

@Injectable()
export class ReportEquipByOsdeService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllLegalPersonEquipmentsCount(
    legalPersons: string[] | null,
    includeChilds: boolean | null,
  ) {
    return this.apollo
      .watchQuery<{
        legalPersonsWithEquipmentCount: ILegalPersonEquipmentCountInterface[];
      }>({
        query: GET_LEGAL_PERSONS_EQUIPMENTS_COUNT,
        variables: {
          legalPersonIds: legalPersons || [],
          includeChilds: includeChilds || false,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.legalPersonsWithEquipmentCount;
        }),
      );
  }

  // findAllPagination(
  //   skip?: number,
  //   take?: number | undefined,
  //   sortField?: ISorting | undefined,
  //   searchFields?: ISearchFilter[],
  //   orSearchFields?: ISearchFilter[],
  // ): Observable<IPaginateOutDTO<IEquipmentReportData>> {
  //   const page: IPaginateDTO = {
  //     skip,
  //     take,
  //     sortField,
  //     searchFields,
  //     orSearchFields,
  //   };
  //   page.select = [
  //     {
  //       key: 'equipment.legalPerson',
  //       alias: 'legalPerson',
  //     },
  //     {
  //       key: 'equipment.classifier',
  //       alias: 'classifier',
  //     },
  //     {
  //       key: 'classifier.equipmentType',
  //       alias: 'equipmentType',
  //     },
  //     {
  //       key: 'classifier.country',
  //       alias: 'country',
  //     },
  //     {
  //       key: 'classifier.brand',
  //       alias: 'brand',
  //     },
  //     {
  //       key: 'classifier.model',
  //       alias: 'model',
  //     },
  //     {
  //       key: 'equipment.currentSituation',
  //       alias: 'currentSituation',
  //     },
  //     {
  //       key: 'equipment.technicalState',
  //       alias: 'technicalState',
  //     },
  //   ];
  //
  //   return this.apollo
  //     .watchQuery<{ getEquipment: IPaginateOutDTO<IEquipmentReportData> }>({
  //       query: GET_ALL_EQUIPMENT,
  //       variables: {
  //         page,
  //       },
  //     })
  //     .valueChanges.pipe(
  //       map((data) => {
  //         return data.data.getEquipment;
  //       }),
  //     );
  // }
}
