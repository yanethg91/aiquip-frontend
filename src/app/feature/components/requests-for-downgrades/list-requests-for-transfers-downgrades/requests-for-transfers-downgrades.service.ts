import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import {
  ICreateRequestsForTransfersDowngrades,
  IRequestsForTransfersDowngrades,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfers-downgrades.interface';
import { map, Observable, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
  CREATE_REQUEST_FOR_TRANSFER_DOWNGRADE,
  DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE,
  GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.queries';
import {
  IRawJsonData,
  IRequestForTransferDowngradesApprove,
  ISecurityUserData,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable()
export class RequestsForTransfersDowngradesService
  implements IServeData<IRequestsForTransfersDowngrades>
{
  // Variable para almacenar los datos del usuario logueado
  private _userData: ISecurityUserData | null = null;

  constructor(
    private apollo: Apollo,
    private httpClient: HttpClient,
  ) {
    this.loadUserDataFromJson();
  }

  findAllPagination(
    skip?: number | undefined,
    take?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IRequestsForTransfersDowngrades>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      select: [
        { key: 'requestsForTransfersDowngrades.equipment', alias: 'equipment' },
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.province', alias: 'eqProvince' },
        { key: 'equipment.depreciation', alias: 'depreciation' },
        { key: 'requestsForTransfersDowngrades.state', alias: 'state' },
        {
          key: 'requestsForTransfersDowngrades.downgradeType',
          alias: 'downgradeType',
        },
        {
          key: 'requestsForTransfersDowngrades.issuingLegalPerson',
          alias: 'issuingLegalPerson',
        },
        {
          key: 'requestsForTransfersDowngrades.receivingLegalPerson',
          alias: 'receivingLegalPerson',
        },

        { key: 'requestsForTransfersDowngrades.province', alias: 'province' },
      ],
      searchFields,
      orSearchFields,
    };
    return this.getRequestsForTransfersDowngrades(page);
  }

  getRequestsForTransfersDowngrades(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestsForTransfersDowngrades>> {
    return this.apollo
      .watchQuery<{
        getRequestsForTransfersDowngrades: IPaginateOutDTO<IRequestsForTransfersDowngrades>;
      }>({
        query: GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              getRequestsForTransfersDowngrades: IPaginateOutDTO<IRequestsForTransfersDowngrades>;
            }
          ).getRequestsForTransfersDowngrades;
        }),
      );
  }

  createRequestForTransferDowngrade(
    createInput: ICreateRequestsForTransfersDowngrades,
  ) {
    return this.apollo.mutate({
      mutation: CREATE_REQUEST_FOR_TRANSFER_DOWNGRADE,
      variables: {
        input: createInput,
      },
    });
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

  approveRequestForTransferDowngrade(ids: string[]) {
    if (!this._userData) {
      console.log('Error al cargar los datos del usuario...');
      throw new Error('Los datos del usuario no se cargaron correctamente...');
    }

    const requestForTransfersDowngrades: IRequestForTransferDowngradesApprove =
      {
        ids: ids,
        securityUserData: this._userData,
      };

    console.log(
      'Datos antes de enviar al backend: ',
      requestForTransfersDowngrades,
    );

    return this.apollo.mutate({
      mutation: APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
      variables: {
        requestForTransfersDowngrades: requestForTransfersDowngrades,
      },
    });
  }

  deleteRequestsForTransfersDowngrades(ids: string[]) {
    return this.apollo.mutate({
      mutation: DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE,
      variables: {
        ids: ids,
      },
    });
  }
}
