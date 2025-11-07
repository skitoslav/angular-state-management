import { Component, inject } from '@angular/core';
import {  UserServiceWithSingleStateV2 } from './user-service-with-single-state-v2';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-service-based-with-single-state-v2',
  imports: [
    NgTemplateOutlet
  ],
  templateUrl: './service-based-with-single-state-v2.html',
  styleUrl: './service-based-with-single-state-v2.css'
})
export class ServiceBasedWithSingleStateV2 {
  public readonly users = inject(UserServiceWithSingleStateV2);

  public loadUsers(): void {
    this.users.loadAll();
  }
}
