import {ComponentPO} from '@lely/playwright';
import {Locator} from '@playwright/test';

export class AvatarComponentPo extends ComponentPO {
  get image(): Locator {
    return this.instance.locator('img')
  }

  get icon(): Locator {
    return this.instance.locator('i')
  }

  get initials(): Locator {
    return this.instance.locator('span')
  }
}
