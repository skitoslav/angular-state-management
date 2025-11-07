import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { TUser } from '../../common/types/user';
import { catchError, debounceTime, EMPTY, finalize, Subject, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Api } from '../../common/services/api';

@Injectable({
  providedIn: 'root'
})
export class UserService extends Api<TUser> {
  protected readonly url = 'https://api.github.com/users';

  private readonly destroyRef = inject(DestroyRef);

  public readonly data = signal<TUser[]>([]);
  public readonly isLoading = signal(false);
  public readonly isLoadingFailed = signal(false);

  public loadAll$ = new Subject<void>();

  constructor() {
    super();

    this.subLoadAllAction();
  }

  public loadAll() {
    this.loadAll$.next();
  }

  private subLoadAllAction(): void {
    this.loadAll$
      .pipe(
        debounceTime(500),
        tap(() => {
          this.isLoading.set(true);
          this.isLoadingFailed.set(false);
        }),
        switchMap(()=>
          this.getAll()
            .pipe(
              catchError((error: any) => {
                this.isLoadingFailed.set(true);
                return EMPTY;
              }),
              finalize(() => this.isLoading.set(false)),
            )
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(((users) => {
        this.data.set(users);
      }));
  }
}
