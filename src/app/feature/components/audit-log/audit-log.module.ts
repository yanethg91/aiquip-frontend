import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuditLogRoutingModule } from './audit-log-routing.module';
import { AuditLogService } from './audit-log.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, AuditLogRoutingModule, ApolloModule, HttpClientModule],
  providers: [AuditLogService],
})
export class AuditLogModule {}
