import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import {
  IReportOverdueRequests,
  IReportOverdueRequestsData
} from '@feature/components/reports/report-overdue-requests-discharge-transfer/auxiliar/report-overdue-requests.interface';
import { GET_ALL_DISCHARGE_REQUESTS_BY_LEGAL_PERSON_IDS } from '@feature/components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer.queries';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ReportOverdueRequestsDischargeService {
  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
  ) {}

  findAllPagination(
    page: IPaginateDTO,
    legalPersonIds?: string[] | null,
    includeChilds?: boolean | null,
  ) {
    return this.apollo
      .watchQuery<{
        findAllTransferDischargeRequests: IPaginateOutDTO<IReportOverdueRequestsData>;
      }>({
        query: GET_ALL_DISCHARGE_REQUESTS_BY_LEGAL_PERSON_IDS,
        variables: {
          page,
          requestType: 'bajas',
          legalPersonIds: legalPersonIds || [],
          includeChildren: includeChilds || false,
        },
      })
      .valueChanges.pipe(
        map((data) => {
          return data.data.findAllTransferDischargeRequests;
        }),
      );
  }
}
