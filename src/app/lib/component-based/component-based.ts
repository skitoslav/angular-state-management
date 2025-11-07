import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from "@angular/common";
import { HttpClient } from '@angular/common/http';
import { TUser } from '../../common/types/user';
import { catchError, finalize, tap, throwError } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-component-based',
    imports: [
      NgTemplateOutlet
    ],
  templateUrl: './component-based.html',
  styleUrl: './component-based.css'
})
export class ComponentBased {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  public readonly users = signal<TUser[]>([]);
  public readonly isLoadingUsers = signal(false);
  public readonly isLoadingUsersFailed = signal(false);

  public loadUsers() {
    this.isLoadingUsers.set(true);
    this.isLoadingUsersFailed.set(false);

    this.http.get<TUser[]>('https://api.github.com/users')
      .pipe(
        tap(() => this.isLoadingUsersFailed.set(false)),
        catchError((error: any) => {
          this.isLoadingUsersFailed.set(true);
          return throwError(() => new Error(error));
        }),
        finalize(() => this.isLoadingUsers.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(((users) => {
        this.users.set(users);
      }))
  }
}
