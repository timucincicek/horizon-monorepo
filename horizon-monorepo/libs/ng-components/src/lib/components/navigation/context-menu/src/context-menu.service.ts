import {ContextMenuItems} from '../../../../tokens/navigation/context-menu/module.token';
import {Injectable, signal} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ContextMenuService {
  public readonly items = signal<ContextMenuItems | null>(null);
}
