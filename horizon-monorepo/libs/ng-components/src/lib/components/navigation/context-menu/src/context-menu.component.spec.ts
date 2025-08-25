import {configureComponentModule} from '@lely/jest';
import {ContextMenuComponent} from './context-menu.component';
import {Component, Signal, signal} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContextMenuRoot} from '../../../../tokens/navigation/context-menu/root.token';
import {ContextMenuItems} from '../../../../tokens/navigation/context-menu/module.token';
import {ContextMenuService} from './context-menu.service';
import {sign} from 'node:crypto';

@Component({
  selector: 'sb-target',
  template: ''
})
class RouteTarget {}

describe('Context menu component', () => {
  let component: ContextMenuComponent;
  let element: HTMLElement;
  let items$: Signal<ContextMenuItems>;

  beforeEach(async () => {
    items$ = signal({
      label: 'Context Menu',
      routerLink: 'context',
      children: [{
        label: 'First Item',
        routerLink: 'context/first'
      }, {
        label: 'Second Item',
        routerLink: 'context/second'
      }]
    });
    ({ component, element } = await configureComponentModule(ContextMenuComponent, {
      providers: [{
        provide: ContextMenuRoot,
        useValue: {
          label: 'Jest Test'
        }
      }, {
        provide: ContextMenuService,
        useValue: {
          items: items$
        }
      }],
      imports: [
        RouterModule.forRoot([])
      ]
    }));
  });

  it('can be compiled', () => {
    expect(component).toBeDefined()
  });

  it('Shows the root item at the start', () => {
    expect(element.querySelectorAll('.context-menu-item')[0]).toHaveTextContent('Jest Test');
  });

  it('Shows the context menu second', () => {
    expect(element.querySelectorAll('.context-menu-item')[1]).toHaveTextContent('Context Menu');
  });


  it('Shows the root context menu items last', () => {
    expect(element.querySelectorAll('.context-menu-item')[2]).toHaveTextContent('First Item');
    expect(element.querySelectorAll('.context-menu-item')[3]).toHaveTextContent('Second Item');
  });

});
