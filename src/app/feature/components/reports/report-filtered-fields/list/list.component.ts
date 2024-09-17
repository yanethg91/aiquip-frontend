import {
  AfterViewInit,
  Component,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { IManageFilteredReportInterface } from '@feature/components/reports/report-filtered-fields/interfaces/manage-filtered-report.interface';
import { TFilter } from '@shared/components/data-grid/component/type/filter.type';
import { IFavoriteInterface } from '@feature/components/reports/report-filtered-fields/interfaces/favorite.interface';
import { ReportFilteredFieldsService } from '@feature/components/reports/report-filtered-fields/report-filtered-fields.service';
import { IDataToShowInterface } from '@feature/components/reports/report-filtered-fields/interfaces/data-to-show.interface';
import { IGroupByInterface } from '@feature/components/reports/report-filtered-fields/interfaces/group-by.interface';
import { IShowColumnsInterface } from '@feature/components/reports/report-filtered-fields/interfaces/show-columns.interface';
import { Router } from '@angular/router';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MatDialog } from '@angular/material/dialog';
import { ReportFilteredFieldsFavoriteService } from '@feature/components/reports/report-filtered-fields/report-filtered-fields-favorite.service';
import { LocalProjectStorageService } from '@shared/services/local-project-storage.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements AfterViewInit, OnInit {
  @ViewChild('table')
  table!: DataGridComponent<IManageFilteredReportInterface>;

  @ViewChild('defaultFav')
  defaultFav!: HTMLInputElement;

  @ViewChild('publicFav')
  publicFav!: HTMLInputElement;

  defaultFilter: TFilter = 'CONTAINS';

  displayedColumns: IManageFilteredReportInterface[] = [];
  historySearch: any[] = [];
  find: IManageFilteredReportInterface[] = [];

  activeCleaner = {
    groupBy: false,
    columns: false,
    fav: false,
  };

  selectedFav: IFavoriteInterface | undefined = undefined;

  public service: ReportFilteredFieldsService = inject(
    ReportFilteredFieldsService,
  );

  configColumnEntity: boolean = true;
  configColumnUser: boolean = true;
  inputFavoriteSearch: string = '';
  data: IDataToShowInterface[] = [];

  groupBy: string[] = new Array<string>();
  groupByShow: IGroupByInterface[] = [
    {
      label: 'Entidad',
      key: 'legalPerson',
      selected: false,
    },
    {
      label: 'Código REEUP',
      key: 'reeup',
      selected: false,
    },
    {
      label: 'Organismo',
      key: 'organism',
      selected: false,
    },
    {
      label: 'Matrícula',
      key: 'carRegistration',
      selected: false,
    },
    {
      label: 'Tipo de equipo',
      key: 'equipmentType',
      selected: false,
    },
    {
      label: 'Marca',
      key: 'brand',
      selected: false,
    },
    {
      label: 'Modelo',
      key: 'model',
      selected: false,
    },
    {
      label: 'No. de serie',
      key: 'serialNumber',
      selected: false,
    },
    {
      label: 'Clasificador',
      key: 'classifier',
      selected: false,
    },
    {
      label: 'Tipo de motor',
      key: 'engineType',
      selected: false,
    },
    {
      label: 'País',
      key: 'country',
      selected: false,
    },
    {
      label: 'Provincia',
      key: 'province',
      selected: false,
    },
    {
      label: 'Municipio',
      key: 'municipality',
      selected: false,
    },
    {
      label: 'Tipo de maquinaria',
      key: 'machineryType',
      selected: false,
    },
    {
      label: 'Parámetro fundamental',
      key: 'fundamentalParameter',
      selected: false,
    },
    {
      label: 'Año puesta en marcha',
      key: 'implementationYear',
      selected: false,
    },
    {
      label: 'Año fabricación',
      key: 'developingYear',
      selected: false,
    },
    {
      label: 'Estado técnico',
      key: 'technicalStatus',
      selected: false,
    },
    {
      label: 'Valor de adquisición',
      key: 'adquisitionValue',
      selected: false,
    },
    {
      label: 'Vida útil',
      key: 'usefulLife',
      selected: false,
    },
    {
      label: 'Motor (no. serie)',
      key: 'engineSerialNumber',
      selected: false,
    },
    {
      label: 'Motor (potencia)',
      key: 'enginePower',
      selected: false,
    },
    {
      label: 'Motor (marca-modelo)',
      key: 'engineBrandModel',
      selected: false,
    },
    {
      label: 'Neumáticos (rin)',
      key: 'tireRin',
      selected: false,
    },
    {
      label: 'Neumáticos (medida)',
      key: 'tireSize',
      selected: false,
    },
    {
      label: 'Neumáticos (cantidad)',
      key: 'tireAmount',
      selected: false,
    },
    {
      label: 'Batería (voltaje)',
      key: 'batteryVolt',
      selected: false,
    },
    {
      label: 'Batería (amperaje)',
      key: 'batteryAmp',
      selected: false,
    },
    {
      label: 'Batería (cantidad)',
      key: 'batteryAmount',
      selected: false,
    },
    {
      label: 'No. solicitud (traslados)',
      key: 'transferNumber',
      selected: false,
    },
    {
      label: 'Fecha solicitud (traslado)',
      key: 'transferRequestDate',
      selected: false,
    },
    {
      label: 'Estado (traslado)',
      key: 'transferStatus',
      selected: false,
    },
    {
      label: 'Tipo de traslado',
      key: 'transferType',
      selected: false,
    },
    {
      label: 'Entidad emisora (traslado)',
      key: 'legalPersonIssuing',
      selected: false,
    },
    {
      label: 'Entidad receptora (traslado)',
      key: 'legalPersonReceiving',
      selected: false,
    },
    {
      label: 'Fecha solicitud (baja técnica)',
      key: 'lowTechnicalRequestDate',
      selected: false,
    },
    {
      label: 'Estado (baja técnica)',
      key: 'lowTechnicalStatus',
      selected: false,
    },
    {
      label: 'Fecha de baja (bajas aprobadas)',
      key: 'lowApprovedDate',
      selected: false,
    },
    {
      label: 'Estado (baja técnica)',
      key: 'lowTechnicalStatus',
      selected: false,
    },
    {
      label: 'Fecha de baja (bajas aprobadas)',
      key: 'lowApprovedDate',
      selected: false,
    },
    {
      label: 'Estado (bajas aprobadas)',
      key: 'lowApprovedStatus',
      selected: false,
    },
    {
      label: 'Entidad padre',
      key: 'legalPersonParent',
      selected: false,
    },
  ];

  columns: IShowColumnsInterface = {
    legalPerson: {
      header: 'Entidad',
      display: false,
      defaultFilter: '',
    },
    reeup: {
      header: 'Código REEUP',
      display: false,
      defaultFilter: '',
    },
    organism: {
      header: 'Organismo',
      display: false,
      defaultFilter: '',
    },
    carRegistration: {
      header: 'Matrícula',
      display: false,
      defaultFilter: '',
    },
    equipmentType: {
      header: 'Tipo de equipo',
      display: false,
      defaultFilter: '',
    },
    brand: {
      header: 'Marca',
      display: false,
      defaultFilter: '',
    },
    model: {
      header: 'Modelo',
      display: false,
      defaultFilter: '',
    },
    serialNumber: {
      header: 'No. serie',
      display: false,
      defaultFilter: '',
    },
    classifier: {
      header: 'Clasificador',
      display: false,
      defaultFilter: '',
    },
    engineType: {
      header: 'Tipo de motor',
      display: false,
      defaultFilter: '',
    },
    country: {
      header: 'País',
      display: false,
      defaultFilter: '',
    },
    province: {
      header: 'Provincia',
      display: false,
      defaultFilter: '',
    },
    municipality: {
      header: 'Municipio',
      display: false,
      defaultFilter: '',
    },
    machineryType: {
      header: 'Tipo de maquinaria',
      display: false,
      defaultFilter: '',
    },
    fundamentalParameter: {
      header: 'Parámetro fundamental',
      display: false,
      defaultFilter: '',
    },
    implementationYear: {
      header: 'Año de puesta en marcha',
      display: false,
      defaultFilter: '',
    },
    developingYear: {
      header: 'Año de fabricación',
      display: false,
      defaultFilter: '',
    },
    technicalStatus: {
      header: 'Estado técnico',
      display: false,
      defaultFilter: '',
    },
    adquisitionValue: {
      header: 'Valor de adquisición',
      display: false,
      defaultFilter: '',
    },
    usefulLife: {
      header: 'Vida útil',
      display: false,
      defaultFilter: '',
    },
    vin: {
      header: 'Vin',
      display: false,
      defaultFilter: '',
    },
    price: {
      header: 'Precio',
      display: false,
      defaultFilter: '',
    },
    netWeight: {
      header: 'Peso neto',
      display: false,
      defaultFilter: '',
    },
    grossWeight: {
      header: 'Peso bruto',
      display: false,
      defaultFilter: '',
    },
    um: {
      header: 'UM',
      display: false,
      defaultFilter: '',
    },
    engineSerialNumber: {
      header: 'Motor (no. serie)',
      display: false,
      defaultFilter: '',
    },
    enginePower: {
      header: 'Motor (potencia)',
      display: false,
      defaultFilter: '',
    },
    engineBrandModel: {
      header: 'Motor (marca-modelo)',
      display: false,
      defaultFilter: '',
    },
    tireSize: {
      header: 'Neumáticos (medida)',
      display: false,
      defaultFilter: '',
    },
    tireRin: {
      header: 'Neumáticos (rin)',
      display: false,
      defaultFilter: '',
    },
    tireAmount: {
      header: 'Neumáticos (cantidad)',
      display: false,
      defaultFilter: '',
    },
    batteryVolt: {
      header: 'Batería (voltaje)',
      display: false,
      defaultFilter: '',
    },
    batteryAmp: {
      header: 'Batería (amperaje)',
      display: false,
      defaultFilter: '',
    },
    batteryAmount: {
      header: 'Batería (cantidad)',
      display: false,
      defaultFilter: '',
    },
    transferNumber: {
      header: 'No. solicitud (traslados)',
      display: false,
      defaultFilter: '',
    },
    transferRequestDate: {
      header: 'Fecha de solicitud (traslado)',
      display: false,
      defaultFilter: '',
    },
    transferStatus: {
      header: 'Estado (traslado)',
      display: false,
      defaultFilter: '',
    },
    transferType: {
      header: 'Tipo de traslado',
      display: false,
      defaultFilter: '',
    },
    legalPersonIssuing: {
      header: 'Entidad emisora (traslado)',
      display: false,
      defaultFilter: '',
    },
    legalPersonReceiving: {
      header: 'Entidad receptora (traslado)',
      display: false,
      defaultFilter: '',
    },
    lowTechnicalRequestDate: {
      header: 'Fecha solicitud (baja técnica)',
      display: false,
      defaultFilter: '',
    },
    lowTechnicalStatus: {
      header: 'Estado (baja técnica)',
      display: false,
      defaultFilter: '',
    },
    lowApprovedDate: {
      header: 'Fecha de baja (bajas aprobadas)',
      display: false,
      defaultFilter: '',
    },
    lowApprovedStatus: {
      header: 'Estado (bajas aprobadas)',
      display: false,
      defaultFilter: '',
    },
    legalPersonParent: {
      header: 'Entidad padre',
      display: false,
      defaultFilter: '',
    },
  };

  fab = [];
  groupData: IGroupByInterface[] = [];

  constructor(
    private router: Router,
    private snackbarService: SnackBarService,
    public dialog: MatDialog,
    private favService: ReportFilteredFieldsFavoriteService,
    private readonly cookieService: LocalProjectStorageService,
  ) {}

  ngAfterViewInit(): void {
    this.findAllFav();
  }

  ngOnInit(): void {
    console.log('implementar ngOnInit()');
  }

  findAllFav() {
    this.favService.findAllFavorites().subscribe((data) => {
      data.forEach((element) => {
        this.pushFavHistory(element);
      });
    });
  }

  selectFav(item: IFavoriteInterface & { selected: boolean }) {
    const selected = item.selected;
    this.resetSelectFav(item);
    this.selectedFav = item;
    this.activeCleaner.fav = !selected;

    !selected && this.favSelection(item);
  }

  resetSelectFav(item: IFavoriteInterface) {
    this.favSelection(item, true);
    this.activeCleaner.fav = false;
  }

  favSelection(item: IFavoriteInterface, remove = false) {
    for (const itemKey in item.filterBy) {
      this.table.addDataToFilter(
        itemKey,
        item.filterBy[itemKey].defaultFilter,
        remove,
      );
    }

    this.historySearch.forEach((data) => {
      if (remove) {
        data.selected = false;
      } else {
        data.selected = data.id == item.id;
      }
    });

    for (const columnsKey in this.columns) {
      if (item.filterBy[columnsKey].display) {
        this.activeCleaner.columns = true;
      }
      this.columns[columnsKey].display = !remove
        ? item.filterBy[columnsKey].display
        : false;
    }

    this.removeGroupBy(remove, remove ? this.groupByShow : item.groupBy);

    item.groupBy.forEach((group: any) => {
      this.groupByShow.forEach((data) => {
        if (data.key == group.key) {
          data.selected = !remove;
        }
      });
    });
  }

  pushFavHistory(data: any) {
    this.historySearch.push({
      ...data,
      filterBy: JSON.parse(data.filterBy as string),
      groupBy: JSON.parse(data.groupBy as string),
      selected: false,
    });
    if (data.default) {
      this.selectFav(
        this.historySearch.at(-1) as IFavoriteInterface & { selected: boolean },
      );
    }
  }

  private removeGroupBy(remove: boolean, param2: any) {}
}
