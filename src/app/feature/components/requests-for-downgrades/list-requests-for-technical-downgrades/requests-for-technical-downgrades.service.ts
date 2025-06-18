import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, Observable, take } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  ICreateRequestsTechnicalDowngrades,
  IRequestsTechnicalDowngrades,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';
import {
  APPROVE_REQUEST_FOR_TECHNICAL_DOWNGRADES,
  CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.queries';
import {
  IRawJsonData,
  IRequestForTransferDowngradesApprove,
  ISecurityUserData,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable()
export class RequestsForTechnicalDowngradesService
  implements IServeData<IRequestsTechnicalDowngrades>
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
  ): Observable<IPaginateOutDTO<IRequestsTechnicalDowngrades>> {
    const page: IPaginateDTO = {
      skip,
      take,
      sortField,
      select: [
        { key: 'requestsForTechnicalDowngrades.equipment', alias: 'equipment' },
        { key: 'requestsForTechnicalDowngrades.state', alias: 'state' },
        {
          key: 'requestsForTechnicalDowngrades.madeBy',
          alias: 'madeBy',
        },
        {
          key: 'requestsForTechnicalDowngrades.approvedBy',
          alias: 'approvedBy',
        },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.province', alias: 'province' },
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'classifier.country', alias: 'country' },
        { key: 'equipment.equipmentEngine', alias: 'equipmentEngine' },
      ],
      searchFields,
      orSearchFields,
    };
    return this.getRequestsForTechnicalDowngrades(page);
  }

  getRequestsForTechnicalDowngrades(
    page: IPaginateDTO,
  ): Observable<IPaginateOutDTO<IRequestsTechnicalDowngrades>> {
    return this.apollo
      .watchQuery<{
        getRequestsForTechnicalDowngrades: IPaginateOutDTO<IRequestsTechnicalDowngrades>;
      }>({
        query: GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              getRequestsForTechnicalDowngrades: IPaginateOutDTO<IRequestsTechnicalDowngrades>;
            }
          ).getRequestsForTechnicalDowngrades;
        }),
      );
  }

  createRequestForTechnicalDowngrade(
    createInput: ICreateRequestsTechnicalDowngrades,
  ) {
    return this.apollo.mutate({
      mutation: CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
      variables: {
        input: createInput,
      },
    });
  }

  approveRequestForTechnicalDowngrade(ids: string[]) {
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
      mutation: APPROVE_REQUEST_FOR_TECHNICAL_DOWNGRADES,
      variables: {
        requestForTechnicalDowngrades: requestForTransfersDowngrades,
      },
    });
  }

  deleteRequestsForTechnicalDowngrades(ids: string[]) {
    return this.apollo.mutate({
      mutation: DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
      variables: {
        ids: ids,
      },
    });
  }
}
