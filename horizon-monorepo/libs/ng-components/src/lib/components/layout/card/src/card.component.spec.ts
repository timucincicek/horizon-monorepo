import {configureComponentModule} from '@lely/jest';

import {CardComponent} from './card.component';

describe('Card Layout Component', () => {
  let component: CardComponent;
  let element: HTMLElement;
  let card: HTMLElement;

  beforeEach(async () => {
    ({ component, element } = await configureComponentModule(CardComponent))
  });

  describe('border', () => {
    it('should be on by default', () => {
      expect(element).not.toHaveClass('card--borderless')
    });

    it('should be off if attribute set to false.', () => {
      component.borderless = false;
      expect(element).not.toHaveClass('card--borderless')
    });

    // Tests the <lely-card border></lely-card>
    it('should be on if attribute is undefined.', () => {
      component.borderless = '';
      expect(element).toHaveClass('card--borderless')
    });

    // Tests the <lely-card border></lely-card>
    it('should be off if attribute is undefined.', () => {
      component.borderless = true;
      expect(element).toHaveClass('card--borderless')
    });
  });
});
