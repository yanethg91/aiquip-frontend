import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoleRoutingModule } from './user-role-routing.module';
import { UserRoleService } from './user-role.service';
import { ApolloModule } from 'apollo-angular';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [CommonModule, UserRoleRoutingModule, ApolloModule, HttpClientModule],
  providers: [UserRoleService],
})
export class UserRoleModule {}
