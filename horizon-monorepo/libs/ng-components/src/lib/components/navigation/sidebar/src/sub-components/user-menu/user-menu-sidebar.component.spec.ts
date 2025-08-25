import {configureComponentModule} from '@lely/jest';
import {UserMenuSidebarComponent} from './user-menu-sidebar.component';

describe('Sidebar : User Menu', () => {
  let component: UserMenuSidebarComponent;

  beforeEach(async () => {
    ({ component } = await configureComponentModule(UserMenuSidebarComponent));
  });

  it('can be compiled', () => {
    expect(true).toBeTruthy();
  });

  describe('initials', () => {
    const testCase = (name: string, expectation: string) => () => {
      component.userDetails = { name } as any
      expect(component.initials).toEqual(expectation);
    }

    it('return CvdL for Cornelis van der Lely ', testCase('Cornelis van der Lely', 'CvdL'));

    it('return CL for Cornelis Lely ', testCase('Cornelis Lely', 'CL'));

    it('return AvT for André van Troost ', testCase('André van Troost', 'AvT'));
  });

});
