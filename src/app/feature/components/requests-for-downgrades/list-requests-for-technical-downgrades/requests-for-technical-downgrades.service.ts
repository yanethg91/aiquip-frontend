/* eslint-disable max-len */
import { Injectable } from '@angular/core';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { map, Observable, take, throwError } from 'rxjs';
import { Apollo } from 'apollo-angular';
import {
  ICreateRequestsTechnicalDowngrades,
  IRequestsTechnicalDowngrades,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/interfaces/requests-for-technical-downgrades.interface';
import {
  APPROVE_REQUEST_FOR_TECHNICAL_DOWNGRADES,
  CREATE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
  DENY_REQUEST_FOR_TECHNICAL_DOWNGRADES,
  GET_ALL_REQUESTS_FOR_TECHNICAL_DOWNGRADES,
} from '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.queries';
import {
  IRawJsonData,
  IRequestForTransferDowngradesApprove,
  ISecurityUserData,
} from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';
import { switchMap } from 'rxjs/operators';
import { FIND_ORGANISM_PARENT_BY_LEGAL_PERSON_ID } from '@shared/querys/legalPeople.queries';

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

  approveRequestForTechnicalDowngrade(
    ids: string[],
    items: IRequestsTechnicalDowngrades[],
  ) {
    if (!this._userData) {
      console.log('Error al cargar los datos del usuario...');
      throw new Error('Los datos del usuario no se cargaron correctamente...');
    }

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

  denyRequestForTechnicalDowngrades(
    ids: string[],
    items: IRequestsTechnicalDowngrades[],
  ) {
    if (!this._userData) {
      console.log('Error al cargar los datos del usuario...');
      throw new Error('Los datos del usuario no se cargaron correctamente...');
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

  deleteRequestsForTechnicalDowngrades(ids: string[]) {
    return this.apollo.mutate({
      mutation: DELETE_REQUEST_FOR_TECHNICAL_DOWNGRADE,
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
              'Aprobada Grupo Final (Baja Técnica y Traslado a empresa del mismo OSDE)',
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
      mutation: APPROVE_REQUEST_FOR_TECHNICAL_DOWNGRADES,
      variables: {
        requestForTechnicalDowngrades: requestData,
      },
    });
  }

  private executeDenyMutation(validIds: string[]) {
    const requestData: IRequestForTransferDowngradesApprove = {
      ids: validIds,
      securityUserData: this._userData,
    };

    return this.apollo.mutate({
      mutation: DENY_REQUEST_FOR_TECHNICAL_DOWNGRADES,
      variables: {
        requestForTechnicalDowngrades: requestData,
      },
    });
  }
}
