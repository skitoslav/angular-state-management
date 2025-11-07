import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { TUser } from '../../common/types/user';
import { catchError, debounceTime, EMPTY, finalize, Subject, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Api } from '../../common/services/api';
import { TEntitiesState } from '../../common/types/state';

@Injectable({
  providedIn: 'root'
})
export class UserServiceWithSingleState extends Api<TUser> {
  protected readonly url = 'https://api.github.com/users';

  private readonly destroyRef = inject(DestroyRef);

  public readonly state: TEntitiesState<TUser> = {
    status: signal('initial'),
    error: signal(null),
    value: signal([])
  };

  public loadAll$ = new Subject<void>();

  constructor() {
    super();

    this.initSubscriptionToLoadAllAction();
  }

  public loadAll() {
    this.loadAll$.next();
  }

  private initSubscriptionToLoadAllAction(): void {
    this.loadAll$
      .pipe(
        debounceTime(500),
        tap(() => {
          this.state.status.set('loading');
          this.state.error.set(null);
        }),
        switchMap(()=>
          this.getAll()
            .pipe(
              tap(() => this.state.status.set('success')),
              catchError((error: any) => {
                this.state.status.set('error');
                this.state.error.set(error);
                return EMPTY;
              }),
            )
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((users) => this.state.value.set(users));
  }
}
