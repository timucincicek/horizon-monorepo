import {InjectionToken} from '@angular/core';
import {NavigationLinkItems} from '../../../models/navigation-link-items.model';

export const MainNavigationItems: InjectionToken<NavigationLinkItems> =
  new InjectionToken<NavigationLinkItems>('Main Navigation');
