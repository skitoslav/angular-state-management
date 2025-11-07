import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { UserService } from './user-service';

@Component({
  selector: 'app-service-based',
  imports: [
    NgTemplateOutlet
  ],
  templateUrl: './service-based.html',
  styleUrl: './service-based.css'
})
export class ServiceBased {
  private readonly usersService = inject(UserService);

  public readonly users = this.usersService.data;
  public readonly isLoadingUsers = this.usersService.isLoading;
  public readonly isLoadingUsersFailed = this.usersService.isLoadingFailed;

  public loadUsers(): void {
    this.usersService.loadAll();
  }
}
