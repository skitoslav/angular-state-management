import { Component, inject } from '@angular/core';
import { UserServiceWithSingleState } from './user-service-with-single-state';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-service-based-with-single-state',
  imports: [
    NgTemplateOutlet
  ],
  templateUrl: './service-based-with-single-state.html',
  styleUrl: './service-based-with-single-state.css'
})
export class ServiceBasedWithSingleState {
  private readonly userServiceWithSingleState = inject(UserServiceWithSingleState);

  public readonly state = this.userServiceWithSingleState.state;

  public loadUsers(): void {
    this.userServiceWithSingleState.loadAll();
  }
}
