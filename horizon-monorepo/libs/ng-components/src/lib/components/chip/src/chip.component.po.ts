import {ComponentPO} from '@lely/playwright';
import {Locator} from '@playwright/test';

export class ChipComponentPo extends ComponentPO {
  get label(): Locator {
    return this.instance.locator('span');
  }

  get cross(): Locator {
    return this.instance.locator('i');
  }

  get isSelected(): Promise<boolean> {
    return this.instance.locator('input[type="checkbox"]')?.isChecked();
  }
}
