import {InjectionToken} from '@angular/core';
import {NavigationLinkItems} from '../../../models/navigation-link-items.model';

export const MainNavigationControls: InjectionToken<NavigationLinkItems> =
  new InjectionToken<NavigationLinkItems>('Navigation Controls');
