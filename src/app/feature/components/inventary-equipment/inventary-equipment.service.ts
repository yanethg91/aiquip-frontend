/* eslint-disable max-len */
import { Injectable } from '@angular/core';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import {
  IPaginateDTO,
  IPaginateOutDTO,
  ISearchFilter,
  IServeData,
  ISorting,
} from '@shared/components/data-grid/component/interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { IFindOneResourceService } from '@shared/interfaces/find-one-resource-service.interface';
import { Apollo } from 'apollo-angular';
import { Observable, map, take } from 'rxjs';
import { InventaryEquipmentCreateDto } from './class/inventary-equipment-create.dto';
import { InventaryEquipmentUpdateDto } from './class/inventary-equipment-update.dto';
import { IBatteryData } from './interface/battery-data.interface';
import { IEngineData } from './interface/engine-data.interface';
import { IInventaryEquipment } from './interface/inventary-equipment.interface';
import { IWheelData } from './interface/wheel-data.interface';
import {
  CREATE_EQUIPMENT,
  FIND_ALL_FOR_PRINT,
  FIND_ALL_PAGINATION_EQUIPMENT,
  FIND_DUPLICATE_PAGINATION_EQUIPMENT,
  FIND_EQUIPMENT_BY_ID,
  FIND_ONE_PAGINATION,
  REMOVE_EQUIPMENT,
  UPDATE_EQUIPMENT,
} from './inventary-equipment.queries';
import { IRawJsonData } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/interfaces/request-for-transfer-downgrades-approve.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable()
export class InventaryEquipmentService
  implements IServeData<IInventaryEquipment>, IFindOneResourceService
{
  private _legalPersonId: string | undefined = undefined;

  constructor(
    private apollo: Apollo,
    private readonly snackBarService: SnackBarService,
    private httpClient: HttpClient,
  ) {
    this.loadLegalPersonIdFromJson();
  }

  loadStaticJson(): Observable<IRawJsonData> {
    return this.httpClient.get<IRawJsonData>('assets/json/data-test.json', {
      headers: new HttpHeaders({
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      }),
    });
  }

  transformJsonDataToStringId(rawData: IRawJsonData): string {
    return rawData.legalPersonDetails.id;
  }

  loadLegalPersonIdFromJson() {
    this.loadStaticJson()
      .pipe(
        map((rawData) => this.transformJsonDataToStringId(rawData)),
        take(1),
      )
      .subscribe({
        next: (legalPersonId) => (this._legalPersonId = legalPersonId),
        error: (err) => {
          console.log('Error cargando el id de la entidad... ', err);
        },
      });
  }

  findAllPagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ): Observable<IPaginateOutDTO<IInventaryEquipment>> {
    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.machineryType', alias: 'machineryType' },
        { key: 'classifier.country', alias: 'country' },
        { key: 'equipment.currentSituation', alias: 'currentSituation' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.province', alias: 'province' },
        { key: 'equipment.uomWG', alias: 'uomWG' },
        { key: 'equipment.uomW', alias: 'uomW' },
        { key: 'equipment.uomPF', alias: 'uomPF' },
        { key: 'equipment.equipmentBattery', alias: 'equipmentBattery' },
        { key: 'equipment.equipmentEngine', alias: 'equipmentEngine' },
        { key: 'equipmentEngine.engineType', alias: 'engineTypeEquipment' },
        { key: 'equipmentEngine.uom', alias: 'engineEquipmentUom' },
        { key: 'equipment.equipmentWheel', alias: 'equipmentWheel' },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
        { key: 'equipment.depreciation', alias: 'depreciation' },
      ],
      searchFields,
      orSearchFields,
    };
    return this.apollo
      .watchQuery({
        query: FIND_ALL_PAGINATION_EQUIPMENT,
        variables: {
          page,
          legalPersonId: null,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          console.log('Equipos: ', data);

          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IInventaryEquipment>;
            }
          ).getEquipment;
        }),
      );
  }

  findOnePagination(
    skip?: number,
    takeData?: number | undefined,
    sortField?: ISorting | undefined,
    searchFields?: ISearchFilter[],
    orSearchFields?: ISearchFilter[],
  ) {
    // Convertir valores numéricos a strings
    const processSearchFields = (fields: ISearchFilter[] | undefined) => {
      if (!fields) return undefined;
      return fields.map((field) => ({
        ...field,
        values: Array.isArray(field.values)
          ? field.values.map((value) => value.toString())
          : field.values.toString(),
      }));
    };

    const page: IPaginateDTO = {
      skip,
      take: takeData,
      sortField,
      select: [
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.machineryType', alias: 'machineryType' },
        { key: 'classifier.country', alias: 'country' },
        { key: 'equipment.currentSituation', alias: 'currentSituation' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.province', alias: 'province' },
        { key: 'equipment.uomWG', alias: 'uomWG' },
        { key: 'equipment.uomW', alias: 'uomW' },
        { key: 'equipment.uomPF', alias: 'uomPF' },
        { key: 'equipment.equipmentBattery', alias: 'equipmentBattery' },
        { key: 'equipment.equipmentEngine', alias: 'equipmentEngine' },
        { key: 'equipmentEngine.engineType', alias: 'engineTypeEquipment' },
        { key: 'equipmentEngine.uom', alias: 'engineEquipmentUom' },
        { key: 'equipment.equipmentWheel', alias: 'equipmentWheel' },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
        { key: 'equipment.depreciation', alias: 'depreciation' },
      ],
      searchFields: processSearchFields(searchFields),
      orSearchFields: processSearchFields(orSearchFields),
    };

    return this.apollo
      .watchQuery({
        query: FIND_ONE_PAGINATION,
        variables: {
          page,
          legalPersonId: null,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getOneEquipment: IPaginateOutDTO<IInventaryEquipment>;
            }
          ).getOneEquipment;
        }),
      );
  }

  findAllForPrint(): Observable<IPaginateOutDTO<IInventaryEquipment>> {
    const page: IPaginateDTO = {
      take: 0,
      select: [
        { key: 'equipment.classifier', alias: 'classifier' },
        { key: 'classifier.equipmentType', alias: 'equipmentType' },
        { key: 'classifier.brand', alias: 'brand' },
        { key: 'classifier.model', alias: 'model' },
        { key: 'equipment.currentSituation', alias: 'currentSituation' },
        { key: 'equipment.technicalState', alias: 'technicalState' },
        { key: 'equipment.legalPerson', alias: 'legalPerson' },
      ],
    };
    return this.apollo
      .watchQuery({
        query: FIND_ALL_FOR_PRINT,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IInventaryEquipment>;
            }
          ).getEquipment;
        }),
      );
  }

  findOneById(id: string) {
    return this.apollo
      .watchQuery({
        query: FIND_EQUIPMENT_BY_ID,
        variables: {
          id,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              findOne: IInventaryEquipment;
            }
          ).findOne;
        }),
      );
  }

  findOneResource(page: IPaginateDTO): Observable<any> {
    return this.apollo
      .watchQuery({
        query: FIND_DUPLICATE_PAGINATION_EQUIPMENT,
        variables: {
          page,
        },
      })
      .valueChanges.pipe(
        take(1),
        map((data) => {
          return (
            data.data as {
              getEquipment: IPaginateOutDTO<IInventaryEquipment>;
            }
          ).getEquipment.items[0];
        }),
      );
  }

  create(
    equipment: InventaryEquipmentCreateDto,
    wheelData: IWheelData[],
    engineData: IEngineData[],
    batteryData: IBatteryData[],
  ) {
    return this.apollo
      .mutate({
        mutation: CREATE_EQUIPMENT,
        variables: {
          input: equipment,
          equipmentWheel: wheelData.map((data) => ({
            measure: data.measure,
            rin: data.rin,
            amount: data.amount,
          })),
          equipmentBattery: batteryData.map((data) => ({
            voltage: data.voltage,
            amperage: data.amperage,
            amount: data.amount,
          })),
          equipmentEngine: engineData.map((data) => ({
            engineType: data.engineType.id,
            serialNumber: data.serialNumber,
            brandModel: data.brandModel,
            power: data.power,
            uom: data.uom.id,
          })),
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.CREATE_SUCCESSFUL,
          );
          return (
            data.data as {
              createInventaryEquipment: IInventaryEquipment;
            }
          ).createInventaryEquipment;
        }),
      );
  }

  edit(
    equipment: InventaryEquipmentUpdateDto,
    wheelData: IWheelData[],
    engineData: IEngineData[],
    batteryData: IBatteryData[],
  ) {
    return this.apollo
      .mutate({
        mutation: UPDATE_EQUIPMENT,
        variables: {
          input: equipment,
          equipmentWheel: wheelData.map((data) => ({
            measure: data.measure,
            rin: data.rin,
            amount: data.amount,
          })),
          equipmentBattery: batteryData.map((data) => ({
            voltage: data.voltage,
            amperage: data.amperage,
            amount: data.amount,
          })),
          equipmentEngine: engineData.map((data) => ({
            engineType: data.engineType.id,
            serialNumber: data.serialNumber,
            brandModel: data.brandModel,
            power: data.power,
            uom: data.uom.id,
          })),
        },
      })
      .pipe(
        take(1),
        map((data) => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
          );
          return (
            data.data as {
              createInventaryEquipment: IInventaryEquipment;
            }
          ).createInventaryEquipment;
        }),
      );
  }

  remove(ids: string[]) {
    return this.apollo
      .mutate({
        mutation: REMOVE_EQUIPMENT,
        variables: {
          ids,
        },
      })
      .pipe(
        take(1),
        map(() => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.DELETE_SUCCESSFUL,
          );
        }),
      );
  }
}
