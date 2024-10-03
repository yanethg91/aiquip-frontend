import { Injectable, OnInit } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { map, tap } from 'rxjs';
import { GET_ALL_EQUIPMENTS_BY_LEGAL_PERSONS } from '@feature/components/reports/report-entity-and-brand/report-entity-and-brand.queries';
import { Observable } from 'rxjs/internal/Observable';
import { IEquipmentReportData } from '@feature/components/reports/report-entity-and-brand/list/auxiliar/equipment-by-entity-and-brand.interface';

@Injectable()
export class ReportEntityAndBrandService {
  equipments!: [];

  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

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
