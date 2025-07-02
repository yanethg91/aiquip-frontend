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
import { map, Observable, take, throwError } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
  CREATE_REQUEST_FOR_TRANSFER_DOWNGRADE,
  DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE,
  DENY_REQUEST_FOR_TRANSFER_DOWNGRADES,
  GET_ALL_REQUESTS_FOR_TRANSFERS_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.queries';
import {
  IRawJsonData,
  IRequestForTransferDowngradesApprove,
  ISecurityUserData,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FIND_ORGANISM_PARENT_BY_LEGAL_PERSON_ID } from '@shared/querys/legalPeople.queries';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { switchMap } from 'rxjs/operators';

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

  getParentOrganismByLegalPersonId(id: string): Observable<ILegalPerson> {
    return this.apollo
      .watchQuery({
        query: FIND_ORGANISM_PARENT_BY_LEGAL_PERSON_ID,
        variables: {
          id: id,
        },
      })
      .valueChanges.pipe(
        map((res) => {
          return (
            res.data as {
              findLegalPersonOrganismParent: ILegalPerson;
            }
          ).findLegalPersonOrganismParent;
        }),
      );
  }

  approveRequestForTransferDowngrade(
    ids: string[],
    items: any[],
  ): Observable<any> {
    if (!this._userData) {
      console.log('Error al cargar los datos del usuario...');
      throw new Error('Los datos del usuario no se cargaron correctamente...');
    }

    // const requestForTransfersDowngrades: IRequestForTransferDowngradesApprove =
    //   {
    //     ids: ids,
    //     securityUserData: this._userData,
    //   };
    //
    // console.log(
    //   'Datos antes de enviar al backend: ',
    //   requestForTransfersDowngrades,
    // );
    //
    // return this.apollo.mutate({
    //   mutation: APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
    //   variables: {
    //     requestForTransfersDowngrades: requestForTransfersDowngrades,
    //   },
    // });

    return this.getParentOrganismByLegalPersonId(
      this._userData.legalPersonDetails.id,
    ).pipe(
      switchMap((parentOrganism: ILegalPerson) => {
        const validIds = this.filterValidRequests(items, parentOrganism);

        if (validIds.length === 0) {
          return throwError(() => new Error('Sin permisos para esta acción'));
        }

        return this.executeApproveMutation(validIds);
      }),
    );
  }

  denyRequestForTransferDowngrades(
    ids: string[],
    items: any[],
  ): Observable<any> {
    if (!this._userData) {
      console.error('Error: Datos de usuario no disponibles');
      throw new Error('Datos de usuario no cargados');
    }

    return this.getParentOrganismByLegalPersonId(
      this._userData.legalPersonDetails.id,
    ).pipe(
      switchMap((parentOrganism: ILegalPerson) => {
        const validIds = this.filterValidRequests(items, parentOrganism);

        if (validIds.length === 0) {
          return throwError(() => new Error('Sin permisos para esta acción'));
        }

        return this.executeDenyMutation(validIds);
      }),
    );
  }

  deleteRequestsForTransfersDowngrades(ids: string[]) {
    return this.apollo.mutate({
      mutation: DELETE_REQUEST_FOR_TRANSFER_DOWNGRADE,
      variables: {
        ids: ids,
      },
    });
  }

  private filterValidRequests(
    items: any[],
    parentOrganism: ILegalPerson,
  ): string[] {
    const validIds: string[] = [];

    for (const item of items) {
      const statusName: string = item.state.name;

      if (parentOrganism.name === 'NACION') {
        if (this.isMiconsApprover()) {
          // Lógica para aprobador MICONS
          if (
            !this.isExcludedStatus(statusName, [
              'Solicitada empresa',
              'Aprobada Empresa (Baja Técnica, Traslado a empresa externa, Traslado a otro OSDE y Traslado a empresa del mismo OSDE)',
              'Solicitada grupo',
              'Aprobada Grupo (Traslado a empresa externa y Traslado a otro OSDE)',
            ])
          ) {
            validIds.push(item.id as string);
          }
        } else {
          // Lógica para otros aprobadores de grupos, osdes, etc
          if (
            !this.isExcludedStatus(statusName, [
              'Solicitada empresa',
              'Aprobada Empresa (Baja Técnica, Traslado a empresa externa, Traslado a otro OSDE y Traslado a empresa del mismo OSDE)',
              'Solicitada grupo',
            ])
          ) {
            validIds.push(item.id as string);
          }
        }
      } else {
        // Lógica para aprobador empresa
        if (!this.isExcludedStatus(statusName, ['Solicitada empresa'])) {
          validIds.push(item.id as string);
        }
      }
    }

    return validIds;
  }

  private isMiconsApprover(): boolean {
    return (
      this._userData?.legalPersonDetails.name ===
        'MINISTERIO DE LA CONSTRUCCION' &&
      this._userData?.roles[0]?.name === 'APROBADOR_MICONS'
    );
  }

  private isExcludedStatus(
    statusName: string,
    excludedStatuses: string[],
  ): boolean {
    return excludedStatuses.includes(statusName);
  }

  private executeApproveMutation(validIds: string[]) {
    const requestData: IRequestForTransferDowngradesApprove = {
      ids: validIds,
      securityUserData: this._userData,
    };

    return this.apollo.mutate({
      mutation: APPROVE_REQUEST_FOR_TRANSFER_DOWNGRADES,
      variables: {
        requestForTransfersDowngrades: requestData,
      },
    });
  }

  private executeDenyMutation(validIds: string[]): Observable<any> {
    const requestData: IRequestForTransferDowngradesApprove = {
      ids: validIds,
      securityUserData: this._userData,
    };

    return this.apollo.mutate({
      mutation: DENY_REQUEST_FOR_TRANSFER_DOWNGRADES,
      variables: { requestForTransfersDowngrades: requestData },
    });
  }
}
