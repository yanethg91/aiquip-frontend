import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IManageFilteredReportInterface } from '@feature/components/reports/report-filtered-fields/interfaces/manage-filtered-report.interface';
import { FIND_ALL_EQUIPMENTS } from '@feature/components/reports/report-filtered-fields/report-filtered-fields.queries';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { Apollo } from 'apollo-angular';
import { map, take } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class ReportFilteredFieldsService {
  constructor(
    private apollo: Apollo,
    private readonly snackbarService: SnackBarService,
  ) {}

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IManageFilteredReportInterface>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      searchFields,
      orSearchFields,
    };

    page.select = [
      { key: 'equipment.classifier', alias: 'classifier' },
      { key: 'equipment.legalPerson', alias: 'legalPerson' },
      { key: 'equipment.equipmentEngine', alias: 'equipmentEngine' },
      { key: 'equipmentEngine.engineType', alias: 'engineType' },
      { key: 'equipment.technicalState', alias: 'technicalState' },
      { key: 'classifier.brand', alias: 'brand' },
      { key: 'classifier.model', alias: 'model' },
      { key: 'classifier.equipmentType', alias: 'equipmentType' },
      { key: 'classifier.machineryType', alias: 'machineryType' },
      { key: 'equipment.currentSituation', alias: 'currentSituation' },
      { key: 'legalPerson.municipality', alias: 'municipality' },
      { key: 'equipment.province', alias: 'province' },
      { key: 'legalPerson.structure', alias: 'structure' },
      { key: 'classifier.country', alias: 'country' },
      { key: 'equipment.equipmentBattery', alias: 'equipmentBattery' },
      { key: 'equipment.equipmentWheel', alias: 'equipmentWheel' },
      { key: 'equipment.depreciation', alias: 'depreciation' },
    ];

    return this.apollo
      .watchQuery({
        query: FIND_ALL_EQUIPMENTS,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          console.log(data.data);
          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IManageFilteredReportInterface>;
            }
          ).getEquipment;
        }),
      );
  }
}
