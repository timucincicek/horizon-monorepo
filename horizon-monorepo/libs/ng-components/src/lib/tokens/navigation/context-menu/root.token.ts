import {InjectionToken} from '@angular/core';
import {ContextMenuItem} from '../../../models/context-menu-item.model';

export interface ContextMenuRoot extends ContextMenuItem {}

export const ContextMenuRoot: InjectionToken<ContextMenuRoot> =
  new InjectionToken<ContextMenuRoot>('Context Menu Root Item');
