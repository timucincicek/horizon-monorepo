import { IconComponent } from './icon.component';
import {Icon} from '../../../models/icons.enum';
import {configureComponentModule} from '@lely/jest';

describe('IconComponent', () => {
  let component: IconComponent;
  let element: HTMLElement;
  let icon: HTMLButtonElement;

  beforeEach(async () => {
    ({ component, element } = await configureComponentModule(IconComponent));
    icon = element.firstChild! as HTMLButtonElement;
  });

  it('shows a question mark by default', () => {
    expect(icon).toHaveClass(`lely-icon-${Icon.Question_mark}`);
  });

  it('can be configured to show another component', () => {
    component.icon = Icon.Alarm;
    expect(icon).toHaveClass(`lely-icon-${Icon.Alarm}`);
  });
});
