import {Icon} from '../../../models/icons.enum';
import {configureComponentModule} from '@lely/jest';
import {DividerComponent} from './divider.component';

const cowImage = 'https://b1157417.smushcdn.com/1157417/wp-content/uploads/2024/07/cow-close-up-of-dairy-cattle-825x550.jpg?lossy=1&strip=1&webp=0';

describe('ButtonComponent', () => {
  let component: DividerComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    ({ component, element } = await configureComponentModule(DividerComponent));
  });

  describe('can be oriented', () => {
    it('horizontal by default.', () => {
      expect(component.orientation).toEqual('horizontal');
      expect(element.querySelector('hr.divider')).not.toBeNull();
      expect(element.querySelector('span.divider')).toBeNull();
    });

    it('vertically.', () => {
      component.orientation = 'vertical';
      expect(element.querySelector('hr.divider')).toBeNull();
      expect(element.querySelector('span.divider')).not.toBeNull();
    });

  });

  describe('inversion', () => {
    it('is off by default.', () => {
      expect(element.querySelector('hr.divider')).not.toHaveClass('divider--inverse');
    });

    it('horizontal bar.', () => {
      component.inverse = true;
      expect(element.querySelector('hr.divider')).toHaveClass('divider--inverse');
    });

    it('vertical bar.', () => {
      component.inverse = true;
      component.orientation = 'vertical';
      expect(element.querySelector('span.divider')).toHaveClass('divider--inverse');
    });

  });
});
