import { Injectable } from '@angular/core';
import { TUser } from '../../common/types/user';
import { ApiWithState } from '../../common/services/api-with-state';

@Injectable({
  providedIn: 'root'
})
export class UserServiceWithSingleStateV2 extends ApiWithState<TUser> {
  protected readonly url = 'https://api.github.com/users';

  constructor() {
    super();
  }
}
