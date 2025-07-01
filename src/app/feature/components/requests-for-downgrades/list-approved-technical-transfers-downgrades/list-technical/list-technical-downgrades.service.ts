import { Injectable } from '@angular/core';
import {
  IRawJsonData,
  ISecurityUserData,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Apollo } from 'apollo-angular';
import {map, Observable, take, throwError} from 'rxjs';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { IApprovedRequestsForTechnicalTransfersDowngrades } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/interfaces/approved-requests-for-technical-transfers-downgrades.interface';
import * as console from 'console';
import { FIND_ALL_TRANSFER_TECHNICAL_REQUESTS_BY_LEGAL_PERSON_ID } from '@feature/components/requests-for-downgrades/list-approved-technical-transfers-downgrades/approved-technical-transfers-downgrades.queries';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ListTechnicalDowngradesService
  implements IServeData<IApprovedRequestsForTechnicalTransfersDowngrades>
{
  // Variable para almacenar los datos del usuario logueado
  private _userData: ISecurityUserData | null = null;

  constructor(
    private apollo: Apollo,
    private httpClient: HttpClient,
  ) {
    this.loadUserDataFromJson();
  }

  loadStaticJson(): Observable<IRawJsonData> {
    return this.httpClient.get<IRawJsonData>('assets/json/data-test.json', {
      headers: new HttpHeaders({
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      }),
    });
  }

  loadUserDataFromJson() {
    this.loadStaticJson()
      .pipe(
        map((rawData) => this.transformJsonDataToISecurityUserData(rawData)),
        take(1),
      )
      .subscribe({
        next: (userData) => (this._userData = userData),
        error: (err) =>
          console.log('Error cargando los datos del usuario... ', err),
      });
  }

  transformJsonDataToISecurityUserData(
    rawData: IRawJsonData,
  ): ISecurityUserData {
    return {
      id: rawData.id,
      fullName: rawData.fullName,
      email: rawData.email,
      firstName: rawData.firstName,
      lastName: rawData.lastName,
      password: rawData.password,
      active: rawData.active,
      userType: rawData.userType,
      legalPersonDetails: {
        id: rawData.legalPersonDetails.id,
        name: rawData.legalPersonDetails.name,
      },
      roles: [
        {
          name: rawData.roles[0].name,
        },
      ],
    };
  }

  findAllPagination(
    skip?: number,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<
    IPaginateOutDTO<IApprovedRequestsForTechnicalTransfersDowngrades>
  > {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      select: [
        { key: 'legalPerson.equipments', alias: 'equipmentFront' },
        { key: 'equipmentFront.province', alias: 'provinceFront' },
        {
          key: 'legalPerson.transferRequestsIssued',
          alias: 'transferRequestsIssued',
        },
        {
          key: 'legalPerson.technicalRequestsIssued',
          alias: 'technicalRequestsIssued',
        },
        {
          key: 'transferRequestsIssued.state',
          alias: 'stateTransfers',
        },
        {
          key: 'transferRequestsIssued.downgradeType',
          alias: 'downgradeTypeTransfers',
        },
        { key: 'technicalRequestsIssued.state', alias: 'stateTechnical' },
        {
          key: 'technicalRequestsIssued.downgradeType',
          alias: 'downgradeTypeTechnical',
        },
      ],
      searchFields,
      orSearchFields,
    };

    return this.getApprovedRequestTransferTechnicalDowngrades(
      this._userData?.id,
      page,
    );
  }

  getApprovedRequestTransferTechnicalDowngrades(
    legalPersonId: string | undefined,
    page: IPaginateDTO,
  ): Observable<
    IPaginateOutDTO<IApprovedRequestsForTechnicalTransfersDowngrades>
  > {
    return this.apollo
      .watchQuery<{
        findAllPaginateLPBranchRequestsTransferTechnicalDowngrades: IPaginateOutDTO<IApprovedRequestsForTechnicalTransfersDowngrades>;
      }>({
        query: FIND_ALL_TRANSFER_TECHNICAL_REQUESTS_BY_LEGAL_PERSON_ID,
        variables: {
          id: '3e6baedd-90b6-4236-b385-208bc98a572b',
          requestType: 'bajas',
          page: page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          console.log('Resultado: ', res.data);
          return (
            res.data as {
              findAllPaginateLPBranchRequestsTransferTechnicalDowngrades: IPaginateOutDTO<IApprovedRequestsForTechnicalTransfersDowngrades>;
            }
          ).findAllPaginateLPBranchRequestsTransferTechnicalDowngrades;
        }),
        catchError((err) => {
          console.log('Error: ', err);
          return throwError(err);
        }),
      );
  }
}
