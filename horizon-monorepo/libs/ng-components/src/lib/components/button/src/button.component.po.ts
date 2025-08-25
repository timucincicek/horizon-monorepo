import {ComponentPO} from '@lely/playwright';
import {Locator} from '@playwright/test';

export class ButtonComponentPO extends ComponentPO {
  get label(): Locator {
    return this.instance.locator('span');
  }

  get leadingIcon(): Locator {
    return this.instance.locator('i.leading');
  }

  get trailingIcon(): Locator {
    return this.instance.locator('i.trailing');
  }

  click(): Promise<void> {
    return this.instance.locator('button').click()
  }
}
