import { WritableSignal } from '@angular/core';

export type TStateStatus = 'initial' | 'loading' | 'error' | 'success';

export type TState = {
  status: WritableSignal<TStateStatus>;
  error: WritableSignal<Error | null>;
}

export type TEntityState<T> = TState & {
  value: WritableSignal<T>;
}

export type TEntitiesState<T> = TState & {
  value: WritableSignal<T[]>;
}
