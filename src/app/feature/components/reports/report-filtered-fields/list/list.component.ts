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
import { MatCheckboxChange } from '@angular/material/checkbox';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { take } from 'rxjs';
import { DataGridGroupComponent } from '@shared/components/data-grid-group/component/data-grid-group.component';
import { ReportsExportService } from '@shared/services/reports-export.service';

@Component({
  selector: 'ai-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent implements AfterViewInit, OnInit {
  @ViewChild('table')
  table!: DataGridGroupComponent<IManageFilteredReportInterface>;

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

  disableActions = {
    export: false,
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
      key: 'legalPerson.name',
      selected: false,
    },
    {
      label: 'Organismo',
      key: 'organism',
      selected: false,
    },
    {
      label: 'Tipo de equipo',
      key: 'classifier.equipmentType.name',
      selected: false,
    },
    {
      label: 'Marca',
      key: 'classifier.brand.name',
      selected: false,
    },
    {
      label: 'Modelo',
      key: 'classifier.model.name',
      selected: false,
    },
    {
      label: 'Clasificador',
      key: 'classifier.code',
      selected: false,
    },
    {
      label: 'Tipo de motor',
      key: 'equipmentEngine.engineType.name',
      selected: false,
    },
    {
      label: 'País',
      key: 'country.name',
      selected: false,
    },
    {
      label: 'Provincia',
      key: 'province.name',
      selected: false,
    },
    {
      label: 'Tipo de maquinaria',
      key: 'classifier.machineryType.name',
      selected: false,
    },
    {
      label: 'Estado técnico',
      key: 'technicalState.name',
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
    registryCode: {
      header: 'Código REEUP',
      display: false,
      defaultFilter: '',
    },
    organism: {
      header: 'Organismo',
      display: false,
      defaultFilter: '',
    },
    noInventary: {
      header: 'No. inventario',
      display: false,
      defaultFilter: '',
    },
    tuition: {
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
    currentSituation: {
      header: 'Situación actual',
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
    fundamental: {
      header: 'Parámetro fundamental',
      display: false,
      defaultFilter: '',
    },
    startUp: {
      header: 'Año de puesta en marcha',
      display: false,
      defaultFilter: '',
    },
    manofactureYear: {
      header: 'Año de fabricación',
      display: false,
      defaultFilter: '',
    },
    technicalState: {
      header: 'Estado técnico',
      display: false,
      defaultFilter: '',
    },
    adqValue: {
      header: 'Valor de adquisición',
      display: false,
      defaultFilter: '',
    },
    useLife: {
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
    weigth: {
      header: 'Peso neto',
      display: false,
      defaultFilter: '',
    },
    weigthG: {
      header: 'Peso bruto',
      display: false,
      defaultFilter: '',
    },
    uomW: {
      header: 'UM (Peso neto)',
      display: false,
      defaultFilter: '',
    },
    uomWG: {
      header: 'UM (Peso bruto)',
      display: false,
      defaultFilter: '',
    },
    uomPF: {
      header: 'UM (Fundamental)',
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
    wheelSize: {
      header: 'Neumáticos (medida)',
      display: false,
      defaultFilter: '',
    },
    wheelRin: {
      header: 'Neumáticos (rin)',
      display: false,
      defaultFilter: '',
    },
    wheelAmount: {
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
    residualValue: {
      header: 'Valor residual',
      display: false,
      defaultFilter: '',
    },
  };

  currentDate: Date;
  formattedCurrentDate: string;
  private transferData: any = {};

  fab = [];
  groupData: IGroupByInterface[] = [];

  constructor(
    private router: Router,
    private snackbarService: SnackBarService,
    public dialog: MatDialog,
    private favService: ReportFilteredFieldsFavoriteService,
    private readonly cookieService: LocalProjectStorageService,
    private reportsExportService: ReportsExportService,
  ) {
    this.currentDate = new Date();
    this.formattedCurrentDate = this.currentDate.toLocaleDateString('es-ES', {
      weekday: 'long', //día de la semana
      day: 'numeric', // día del mes
      month: 'long', // mes
      year: 'numeric', // año
    });
  }

  ngOnInit(): void {
    this.findAllManageFilteredReport();
  }

  ngAfterViewInit(): void {
    this.findAllFav();
  }

  findAllManageFilteredReport(): Promise<void> {
    return new Promise((resolve) => {
      this.service.findAllPagination().subscribe((data) => {
        data.items.forEach((e) => {
          const dataToShow: IDataToShowInterface = {
            legalPerson: !this.columns['legalPerson'].display
              ? e.legalPerson.name
              : '-',
            registryCode: !this.columns['registryCode'].display
              ? e.legalPerson.registryCode
              : '-',
            organism: !this.columns['organism'].display
              ? e.legalPerson.organization?.organization.name
              : '-',
            tuition: !this.columns['tuition'].display ? e.tuition : '-',
            noInventary: !this.columns['noInventary'].display
              ? e.noInventary
              : '-',
            equipmentType: !this.columns['equipmentType'].display
              ? e.classifier.equipmentType.name
              : '-',
            brand: !this.columns['brand'].display
              ? e.classifier.brand.name
              : '-',
            model: !this.columns['model'].display
              ? e.classifier.model.name
              : '-',
            serialNumber: !this.columns['serialNumber'] ? e.sNumber : '-',
            currentSituation: !this.columns['currentSituation'].display
              ? e.currentSituation.name
              : '-',
            classifier: !this.columns['classifier'].display
              ? e.classifier.code
              : '-',
            enginePower: !this.columns['engineType'].display
              ? e.equipmentEngine.power
              : '-',
            engineSerialNumber: !this.columns['engineSerialNumber'].display
              ? e.equipmentEngine.serialNumber
              : '-',
            engineBrandModel: !this.columns['engineBrandModel'].display
              ? e.equipmentEngine.brandModel
              : '-',
            municipality: !this.columns['municipality'].display
              ? e.legalPerson.municipality?.name
              : '-',
            province: !this.columns['province'].display ? e.province.name : '-',
            country: !this.columns['country'].display
              ? e.province.country?.name
              : '-',
            fundamental: !this.columns['fundamental'].display
              ? e.fundamental
              : '-',
            manofactureYear: !this.columns['manofactureYear'].display
              ? e.manofactureYear
              : '-',
            startUp: !this.columns['startUp'].display ? e.startUp : '-',
            technicalState: !this.columns['technicalState'].display
              ? e.technicalState.name
              : '-',
            adqValue: !this.columns['adqValue'].display ? e.adqValue : '-',
            useLife: !this.columns['useLife'].display ? e.useLife : '-',
            vin: !this.columns['vin'].display ? e.vin : '-',
            price: !this.columns['price'].display ? e.price : '-',
            weigth: !this.columns['weigth'].display ? e.weigth : '-',
            weigthG: !this.columns['weigthG'].display ? e.weigthG : '-',
            uomW: !this.columns['uomW'].display ? e.uomW?.name : '-',
            uomWG: !this.columns['uomWG'].display ? e.uomWG?.name : '-',
            uomPF: !this.columns['uomPF'].display ? e.uomPF?.name : '-',
            wheelAmount: !this.columns['wheelAmount'].display
              ? e.wheel?.amount
              : '-',
            wheelRin: !this.columns['wheelRin'].display ? e.wheel?.rin : '-',
            wheelSize: !this.columns['wheelSize'].display
              ? e.wheel?.measure
              : '-',
            batteryAmount: !this.columns['batteryAmount'].display
              ? e.battery?.amount
              : '-',
            batteryAmp: !this.columns['batteryAmp'].display
              ? e.battery?.amperage
              : '-',
            batteryVolt: !this.columns['batteryVolt'].display
              ? e.battery?.voltage
              : '-',
            transferNumber: !this.columns['transferNumber'].display
              ? e.transferNumber
              : '-',
            transferRequestDate: !this.columns['transferRequestDate'].display
              ? e.transferRequestDate
              : '-',
            transferStatus: !this.columns['transferStatus'].display
              ? e.transferStatus
              : '-',
            transferType: !this.columns['transferType'].display
              ? e.transferType
              : '-',
            legalPersonIssuing: !this.columns['legalPersonIssuing'].display
              ? e.legalPersonIssuing
              : '-',
            legalPersonReceiving: !this.columns['legalPersonReceiving'].display
              ? e.legalPersonReceiving
              : '-',
            lowApprovedStatus: !this.columns['lowApprovedStatus'].display
              ? e.lowApprovedStatus
              : '-',
            lowApprovedDate: !this.columns['lowApprovedDate'].display
              ? e.lowApprovedDate
              : '-',
            lowTechnicalStatus: !this.columns['lowTechnicalStatus'].display
              ? e.lowTechnicalStatus
              : '-',
            lowTechnicalRequestDate: !this.columns['lowTechnicalRequestDate']
              .display
              ? e.lowTechnicalRequestDate
              : '-',
            legalPersonParent: !this.columns['legalPersonParent'].display
              ? '-'
              : '-',
            residualValue: !this.columns['residualValue'].display
              ? e.residualValue?.residualValue
              : '-',
          };
          this.data.push(dataToShow);
        });
      });
      resolve();
    });
  }

  findAllFav() {
    this.favService.findAllFavorites().subscribe((data) => {
      data.forEach((element) => {
        this.pushFavHistory(element);
      });
    });
  }

  deleteMany() {
    this.dialog
      .open(DialogBasicComponent, {
        data: {
          value: 1,
        },
      })
      .afterClosed()
      .subscribe((result: boolean) => {
        /* eslint-disable */
        console.log('Eliminado');
      });
  }

  deleteSearchFavorite(event: any, item: IFavoriteInterface) {
    event.stopPropagation();
    if (item.public) {
      this.snackbarService.openSnackBar('El filtro es público y no puede ser eliminado.', "warning");
      return;
    }
    this.dialog.open(DialogBasicComponent, {
      data: {
        value: 1,
      },
    }).afterClosed().pipe(
      take(1)
    ).subscribe((data) => {
      if (data) {
        this.favService.removeFavorite(item.id!).subscribe((data) => {
          this.historySearch = this.historySearch.filter((e) => e.id !== item.id);
        });
      }
    });
  }

  saveSearch(event: any) {
    event.stopPropagation();
    this.table.getDataFromKeys(Object.keys(this.columns)).forEach((data) => {
      this.columns[data.key].defaultFilter = data.data;
    });
    const data: IFavoriteInterface = {
      filterBy: JSON.stringify(this.columns),
      groupBy: JSON.stringify(this.groupData),
      name: this.inputFavoriteSearch,
      default: this.defaultFav.checked,
      public: this.publicFav.checked,
    };

    this.favService.createFavorite(data).subscribe((data: IFavoriteInterface) => {
      this.pushFavHistory(data);
      this.inputFavoriteSearch = '';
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

  /* GroupBy actions */
  groupByCategory(
    ob: MatCheckboxChange,
    group: IGroupByInterface,
    addToGroupBy = true,
  ) {
    this.groupByCategoryCheck(ob.checked, group, addToGroupBy);
  }

  removeGroupBy(remove: boolean, item: any = this.groupByShow) {
    if (remove) {
      this.groupByShow = this.groupByShow.map((data) => ({
        ...data,
        selected: false,
      }));
    }
  }

  removeConfigColumn() {
    Object.keys(this.columns).forEach((key) => {
      this.columns[key].display = false;
    });
    this.activeCleaner.columns = false;
  }

  groupByCategoryCheckSelection(iterable: any, remove: boolean) {
    for (const data of iterable) {
      this.groupByCategoryCheck(
        !remove,
        {
          key: data.key,
          label: data.label,
          selected: true,
        },
        false,
      );
    }
  }

  /* Config columns */
  configColumns(ob: MatCheckboxChange, item: any) {
    this.columns[item.key].display = !this.columns[item.key].display;
    this.activeCleaner.columns =
      Object.keys(this.columns).filter((key) => this.columns[key].display)
        .length > 0;
  }

  private groupByCategoryCheck(
    ob: boolean,
    group: IGroupByInterface,
    addToGroupBy: boolean,
  ) {
    if (ob) {
      this.table.pushGroupByValues({
        key: group.key,
        label: group.label,
      });

      addToGroupBy &&
        this.groupData.push({
          key: group.key,
          label: group.label,
          selected: group.selected,
        });
    } else {
      this.table.deleteGroupByValues(group.key);
      addToGroupBy &&
        (this.groupData = this.groupData.filter(
          (data) => data.key != group.key,
        ));
    }
    this.activeCleaner.groupBy = this.table.groupByColumns.length > 0;
  }

  /**
   * Exporta el reporte actual a Excel
   */
  exportToExcel(): void {
    const reportData = {
      fileName: 'aiquip/reporte-campos-filtrados.jasper',
      data: {
        fechaGeneracion: this.formattedCurrentDate,
        // Este reporte obtiene todos los datos sin filtros específicos
      }
    };

    const filename = `reporte-campos-filtrados-${new Date().toISOString().split('T')[0]}`;
    this.reportsExportService.exportToExcel(reportData, filename);
  }
}
