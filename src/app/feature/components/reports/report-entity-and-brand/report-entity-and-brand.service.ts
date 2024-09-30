import { Injectable, OnInit } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, tap } from 'rxjs';
import {
  GET_ALL_EQUIPMENT,
  GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
} from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.queries';
import { Observable } from 'rxjs/internal/Observable';
import { IEquipmentReportData } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';
import { ReportFilteringDataTransferService } from '@feature/components/reports/reports-filtering/report-filtering-data-transfer.service';
import { IDataTransferInterface } from '@feature/components/reports/reports-filtering/interface/i-data-transfer.interface';
import { log } from '@angular-devkit/build-angular/src/builders/ssr-dev-server';

@Injectable()
export class ReportEntityAndBrandService {
  equipments!: [];

  selectedEntities: string[] | null = [];
  includeChilds: boolean | null = false;

  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
    private readonly serviceDataTransfer: ReportFilteringDataTransferService,
  ) {
    this.serviceDataTransfer.getUpdatedData().subscribe((data) => {
      this.selectedEntities = data.legalPersonIds;
      this.includeChilds = data.includeChilds;
    });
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
  //       key: 'classifier.brand',
  //       alias: 'brand',
  //     },
  //     {
  //       key: 'classifier.model',
  //       alias: 'model',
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

  findAllPaginationByEntities(
    page: IPaginateDTO,
    legalPersonIds: string[] | null,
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
        key: 'equipment.legalPerson',
        alias: 'legalPerson',
      },
      {
        key: 'equipment.classifier',
        alias: 'classifier',
      },
      {
        key: 'classifier.brand',
        alias: 'brand',
      },
      {
        key: 'classifier.model',
        alias: 'model',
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
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.findAllEquipmentsByLegalPerson;
        }),
      );
  }

  findAllPaginationByEntities(
    page: IPaginateDTO,
    legalPersonIds: string[] | null,
  ): Observable<IPaginateOutDTO<IEquipmentReportData>> {
    return this.apollo
      .watchQuery<{
        findAllEquipmentsByLegalPerson: IPaginateOutDTO<IEquipmentReportData>;
      }>({
        query: GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
        variables: {
          page,
          ids: legalPersonIds || [],
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.findAllEquipmentsByLegalPerson;
        }),
      );
  }

  // findAllPaginationByLegalPersonIds(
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
  //
  //   const legalPersonIds = this.selectedEntities;
  //   console.log('Entidades fuera del subscriber: ', legalPersonIds);
  //
  //   return this.apollo
  //     .watchQuery<{
  //       findAllEquipmentsByLegalPerson: IPaginateOutDTO<IEquipmentReportData>;
  //     }>({
  //       query: GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS,
  //       variables: {
  //         page,
  //         ids: legalPersonIds || [],
  //       },
  //     })
  //     .valueChanges.pipe(
  //       map((data) => {
  //         return data.data.findAllEquipmentsByLegalPerson;
  //       }),
  //     );
  // }
}
