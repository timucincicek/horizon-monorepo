import {configureComponentModule} from '@lely/jest';

import {ModuleRoot} from './module-root.component';

describe('Module Root Component', () => {
  let component: ModuleRoot;

  beforeEach(async () => {
    ({ component } = await configureComponentModule(ModuleRoot))
  });

  it('Can be instantiated', () => {
    expect(component).toBeDefined();
  });
});
