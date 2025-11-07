import { DestroyRef, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UUID } from '../types/uuid';
import { TStateStatus } from '../types/state';
import { catchError, debounceTime, EMPTY, finalize, Subject, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export abstract class ApiWithState<T> {
  private readonly _http = inject(HttpClient);
  private readonly _destroyRef = inject(DestroyRef);

  protected abstract readonly url: string;

  public readonly value = signal<T[] | null>(null);
  public readonly status = signal<TStateStatus>('initial');
  public readonly error = signal<Error | null>(null);

  private readonly loadAll$ = new Subject<void>();

  constructor() {
    this.initSubscriptionToLoadAllAction();
  }

  public loadAll() {
    this.loadAll$.next();
  }

  // getAll & getOne - взаимоисключающие в стэйте?
  protected getAll() {
    return this._http.get<T[]>(this.url);
  }

  protected getOne(id: UUID) {
    return this._http.get<T>(this.url + `/${id}`);
  }

  protected createOne(data: Partial<T>) {
    return this._http.post<T>(this.url, data);
  }

  protected updateOne(id: UUID, data: Partial<T>) {
    return this._http.put<T>(this.url + `/${id}`, data);
  }

  protected deleteOne(id: UUID) {
    return this._http.delete<T | null>(this.url + `/${id}`);
  }

  private initSubscriptionToLoadAllAction(): void {
    this.loadAll$
      .pipe(
        debounceTime(500),
        tap(() => {
          this.status.set('loading');
          this.error.set(null);
        }),
        switchMap(()=>
          this.getAll()
            .pipe(
              tap(() => this.status.set('success')),
              catchError((error: any) => {
                this.status.set('error');
                this.error.set(error);
                return EMPTY;
              }),
            )
        ),
        takeUntilDestroyed(this._destroyRef)
      )
      .subscribe(((users) => this.value.set(users)));
  }
}
