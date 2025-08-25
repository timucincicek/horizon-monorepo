import {InjectionToken} from '@angular/core';
import {UserDetails} from '../../models/user-details.model';

export const LoggedInUserDetails: InjectionToken<UserDetails> =
  new InjectionToken<UserDetails>('User Details');
