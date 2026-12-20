import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationRoutingModule } from './notification-routing.module';
import { NotificationService } from './notification.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, NotificationRoutingModule, ApolloModule, HttpClientModule],
  providers: [NotificationService],
})
export class NotificationModule {}
