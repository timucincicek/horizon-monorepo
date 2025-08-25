import { ChangeDetectionStrategy, Component, effect, Signal } from '@angular/core';
import { ContextMenuRoot } from '../../../../tokens/navigation/context-menu/root.token';
import { ContextMenuItems } from '../../../../tokens/navigation/context-menu/module.token';
import { ContextMenuService } from './context-menu.service';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'lely-context-menu',
  templateUrl: './context-menu.component.html',
  imports: [
    RouterLink,
    RouterLinkActive
  ]
})
export class ContextMenuComponent {
  protected context$: Signal<ContextMenuItems | null>;
  protected context: ContextMenuItems | null;

  constructor(
    protected readonly root: ContextMenuRoot,
    contextMenuService: ContextMenuService
  ) {
    this.context$ = contextMenuService.items;
    this.context = null;

    effect(() => {
      this.context = this.context$();
    });
  }

}
