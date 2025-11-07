import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UUID } from '../types/uuid';

export abstract class Api<T> {
  private readonly _http = inject(HttpClient);

  protected abstract readonly url: string;

  protected getAll() {
    return this._http.get<T[]>(this.url);
  }

  protected getOne(id: UUID) {
    return this._http.get<T>(this.url + `/${id}`);
  }

  protected create(data: Partial<T>) {
    return this._http.post<T>(this.url, data);
  }

  protected update(id: UUID, data: Partial<T>) {
    return this._http.put<T>(this.url + `/${id}`, data);
  }

  protected delete(id: UUID) {
    return this._http.delete<T | null>(this.url + `/${id}`);
  }
}
