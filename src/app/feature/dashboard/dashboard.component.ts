import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Apollo } from 'apollo-angular';
import { gql } from 'apollo-angular';
import { map, take } from 'rxjs';

/**
 * Tablero principal (RF-INF-15): resumen del ciclo de vida de los equipos —
 * inventario, solicitudes pendientes y accesos a los módulos SICON.
 */
@Component({
  standalone: true,
  imports: [CommonModule, RouterOutlet, MatCardModule, MatIconModule, MatButtonModule],
  selector: 'ai-dashboard',
  template: `
    <div class="dashboard">
      <h2>Panel general del sistema</h2>
      <div class="cards">
        <mat-card class="card">
          <mat-icon>precision_manufacturing</mat-icon>
          <div>
            <h3>{{ equipmentCount }}</h3>
            <p>Equipos inventariados</p>
          </div>
        </mat-card>
        <mat-card class="card">
          <mat-icon>business</mat-icon>
          <div>
            <h3>{{ legalPersonCount }}</h3>
            <p>Entidades registradas</p>
          </div>
        </mat-card>
        <mat-card class="card">
          <mat-icon>rule</mat-icon>
          <div>
            <h3>{{ equipmentTypeCount }}</h3>
            <p>Tipos de equipos</p>
          </div>
        </mat-card>
      </div>
      <div class="modules">
        <a mat-stroked-button routerLink="/inv-eq">
          <mat-icon>inventory_2</mat-icon> Inventario de equipos
        </a>
        <a mat-stroked-button routerLink="/reports/inv-reports">
          <mat-icon>assessment</mat-icon> Reportes de inventario
        </a>
        <a mat-stroked-button routerLink="/requests-for-downgrades/requests-for-technical-downgrades">
          <mat-icon>archive</mat-icon> Bajas técnicas
        </a>
        <a mat-stroked-button routerLink="/exploitation/tarifa-horaria/equipment-hourly-cost-profile/list">
          <mat-icon>schedule</mat-icon> Tarifa horaria
        </a>
      </div>
    </div>
  `,
  styles: [
    `
      .dashboard {
        padding: 24px;
      }
      .cards {
        display: flex;
        gap: 16px;
        flex-wrap: wrap;
        margin: 20px 0;
      }
      .card {
        display: flex;
        align-items: center;
        gap: 16px;
        min-width: 220px;
        padding: 20px;
      }
      .card mat-icon {
        font-size: 42px;
        width: 42px;
        height: 42px;
        color: #2c5282;
      }
      .card h3 {
        margin: 0;
        font-size: 30px;
      }
      .card p {
        margin: 0;
        color: #777;
        font-size: 12px;
      }
      .modules {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin-top: 12px;
      }
      a {
        gap: 8px;
      }
    `,
  ],
})
export class DashboardComponent implements OnInit {
  equipmentCount = 0;
  legalPersonCount = 0;
  equipmentTypeCount = 0;

  constructor(private readonly apollo: Apollo) {}

  ngOnInit(): void {
    this.apollo
      .watchQuery<{ getEquipment: { count: number } }>({
        query: gql`query { getEquipment(paginationDto: { skip: 0, take: 1 }) { count } }`,
      })
      .valueChanges.pipe(take(1), map((r) => r.data?.getEquipment?.count ?? 0))
      .subscribe((c) => (this.equipmentCount = c));
    this.apollo
      .watchQuery<{ findAllPaginationLegalPerson: { count: number } }>({
        query: gql`query { findAllPaginationLegalPerson(paginationDto: { skip: 0, take: 1 }) { count } }`,
      })
      .valueChanges.pipe(take(1), map((r) => r.data?.findAllPaginationLegalPerson?.count ?? 0))
      .subscribe((c) => (this.legalPersonCount = c));
    this.apollo
      .watchQuery<{ getEquipmentType: { count: number } }>({
        query: gql`query { getEquipmentType(paginationDto: { skip: 0, take: 1 }) { count } }`,
      })
      .valueChanges.pipe(take(1), map((r) => r.data?.getEquipmentType?.count ?? 0))
      .subscribe((c) => (this.equipmentTypeCount = c));
  }
}
