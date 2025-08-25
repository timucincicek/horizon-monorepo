import {Icon} from '../../../models/icons.enum';
import {configureComponentModule} from '@lely/jest';
import {AvatarComponent} from './avatar.component';
import {AvatarSize} from '../../../models/avatar-size.enum';

const cowImage = 'https://b1157417.smushcdn.com/1157417/wp-content/uploads/2024/07/cow-close-up-of-dairy-cattle-825x550.jpg?lossy=1&strip=1&webp=0';

describe('Avatar component', () => {
  let component: AvatarComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    ({ component, element } = await configureComponentModule(AvatarComponent));
  });

  describe('image', () => {
    it('should not be set by default.', () => {
      expect(element.querySelector('img')).toBeNull();
    });

    it('can be set by providing a source.', () => {
      component.image = cowImage;
      expect(element.querySelector('img')).not.toBeNull();
    });
  });

  describe('icon', () => {
    it('should not be set by default.', () => {
      expect(element.querySelector('i')).toBeNull();
    });

    it('can be set by providing an icon.', () => {
      component.icon = Icon.Apps;
      expect(element.querySelector('i')).toHaveClass(`lely-icon-${Icon.Apps}`);
    });

    it('can be set by providing an image.', () => {
      component.icon = Icon.Apps;
      component.image = cowImage;
      expect(element.querySelector('i')).toBeNull();
    });
  });

  describe('initials', () => {
    it('are blanc by default.', () => {
      expect(element).toHaveTextContent('');
    });

    it('can be set by providing input for them.', () => {
      component.initials = 'JT';
      expect(element).toHaveTextContent('JT');
    });

    it('can be overridden by an image.', () => {
      component.image = cowImage;
      component.initials = 'LT';
      expect(element).not.toHaveTextContent(`LT`);
    });

    it('can be overridden by an icon.', () => {
      component.icon = Icon.Panel;
      component.initials = 'LT';
      expect(element.querySelector('i')).toHaveClass(`lely-icon-${Icon.Panel}`);
      expect(element).not.toHaveTextContent(`LT`);
    });
  });

  describe('size', () => {
    it('does not set a class by default', () => {
      Object.keys(AvatarSize).forEach((size: string) => {
        expect(element).not.toHaveClass('avatar--'+size.toLowerCase())
      });
    });

    const testAvatarSizeCase = (size: AvatarSize) => () => {
      component.size = size;
      expect(element).toHaveClass('avatar--'+size.toLowerCase())
    }

    it(`can be set to the LG size.`, testAvatarSizeCase(AvatarSize.LG));
    it(`can be set to the MD size.`, testAvatarSizeCase(AvatarSize.MD));
    it(`can be set to the SM size.`, testAvatarSizeCase(AvatarSize.SM));
    it(`can be set to the XS size.`, testAvatarSizeCase(AvatarSize.XS));
  });
});
