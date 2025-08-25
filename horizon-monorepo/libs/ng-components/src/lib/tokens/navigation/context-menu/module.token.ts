import {InjectionToken} from '@angular/core';
import {ContextMenuItem} from '../../../models/context-menu-item.model';

export interface ContextMenuItems extends ContextMenuItem{
  children: Array<ContextMenuItem | ContextMenuItems>
}

export const ContextMenuItems: InjectionToken<ContextMenuItems> =
  new InjectionToken<ContextMenuItems>('Context Menu Module Items');
