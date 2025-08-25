import { ComponentPO } from '@lely/playwright';

export class ApplicationPageTemplatePO extends ComponentPO {
    get sidebar() {
        return this.instance.locator('left-aside .sidebar');
    }

    get contextMenu() {
        return this.instance.locator('main .context-menu');
    }

    getContent<PO extends ComponentPO>(po: typeof ComponentPO): PO {
        return po.getInstance(this.instance.locator('main .content-container'));
    }
}