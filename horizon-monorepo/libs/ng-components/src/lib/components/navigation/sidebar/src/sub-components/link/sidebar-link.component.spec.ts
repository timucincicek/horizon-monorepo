import {configureComponentModule} from '@lely/jest';
import {SidebarLinkComponent} from './sidebar-link.component';
import {Icon} from '../../../../../../models/icons.enum';

describe('Sidebar Link', () => {
  let component: SidebarLinkComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    ({ component, element } = await configureComponentModule(SidebarLinkComponent));
  });

  describe('label', () => {
    it('is visible by default.', () => {
      expect(element.querySelector('span.sidebar-link--label')).not.toBeNull();
    });

    it('can be hidden.', () => {
      component.hideLabel = true;
      expect(element.querySelector('span.sidebar-link--label')).toBeNull();
    });

    it('can be provided a value.', () => {
      expect(element.querySelector('span.sidebar-link--label')?.textContent).toEqual('');
      component.label = 'Test label';
      expect(element.querySelector('span.sidebar-link--label')?.textContent).toEqual('Test label');
    });
  });

  describe('leadingIcon', () => {
    it('is not set by default.', () => {
      expect(element.querySelector('i')).toBeNull()
    });

    it('is not set by default.', () => {
      component.leadingIcon = Icon.Alarm;
      expect(element.querySelector('i')).toHaveClass('lely-icon-alarm')
    });
  });

  describe('leadingIcon', () => {
    it('is not set by default.', () => {
      expect(element.querySelector('i')).toBeNull()
    });

    it('is not set by default.', () => {
      component.trailingIcon = Icon.Alarm;
      expect(element.querySelector('span + i')).toHaveClass('lely-icon-alarm')
    });
  });
});
