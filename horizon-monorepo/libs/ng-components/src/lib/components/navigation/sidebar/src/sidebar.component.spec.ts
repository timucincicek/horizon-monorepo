import {configureComponentModule} from '@lely/jest';
import {SidebarComponent} from './sidebar.component';
import {ComponentFixture} from '@angular/core/testing';

describe('Sidebar component', () => {
  let fixture: ComponentFixture<SidebarComponent>;
  let component: SidebarComponent;
  let element: HTMLElement;
  let links: HTMLElement;
  let controls: HTMLElement;

  beforeEach(async () => {
    ({ component, element, fixture } = await configureComponentModule(SidebarComponent));
    links = element.querySelector('#application-navigation')!;
    controls = element.querySelector('#application-controls')!;
  });

  it('can be compiled', () => {
    expect(true).toBeTruthy();
  });

  describe('by default', () => {
    const instance = new SidebarComponent();

    it('has an empty list of navigation items', () => {
      expect(instance.navigationItems).toEqual([]);
    });

    it('has an empty list of navigation controls', () => {
      expect(instance.navigationControls).toEqual([]);
    });
  });

  describe('collapse', () => {
    it('is on by default.', () => {
      expect(element).toHaveClass('sidebar--collapsed');
    });

    it('can be turned off through toggling', () => {
      component.toggleCollapse();
      fixture.detectChanges();
      expect(element).not.toHaveClass('sidebar--collapsed');
    });
  });

  it('correctly renders the navigation items.', () => {
    expect(links.querySelectorAll('lely-sidebar-link').length).toBe(0);
    component.navigationItems = [
      { i18nLabel: '@@first', label: 'First', routerLink: '/First' },
      { i18nLabel: '@@second', label: 'Second', routerLink: '/Second' }
    ];
    expect(links.querySelectorAll('lely-sidebar-link').length).toBe(2);
  });

  it('has the collapse control by default', () => {
    expect(controls.querySelector('lely-sidebar-link')).toHaveClass('sidebar-collapse-control')
  });

  it('correctly renders the navigation controls.', () => {
    expect(controls.querySelectorAll('lely-sidebar-link').length).toBe(1);
    component.navigationControls = [
      { i18nLabel: '@@first', label: 'First', routerLink: '/First' },
      { i18nLabel: '@@second', label: 'Second', routerLink: '/Second' }
    ];
    expect(controls.querySelectorAll('lely-sidebar-link').length).toBe(3);
  });
});
