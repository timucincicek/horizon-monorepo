import {test, expect} from '@playwright/test';
import {StoryPO} from '../../../../.storybook/playwright/story.po';
import { ChipComponentPo } from './chip.component.po';

const storyBookCategory ='Components/Chip';
const storyBookStory ='Chip';


test.describe('Chip component', async () => {
  test.describe('when dismissible', () => {
    test.beforeEach(StoryPO.open(storyBookCategory, storyBookStory));

    test('has the provided label', async ({page}) => {
      const po: ChipComponentPo = await StoryPO.getComponentPO(page, ChipComponentPo);
      await expect(po.label).toBeVisible();
      await expect(po.label).toHaveText('Label');
    });

    test('shows a cross by default', async ({page}) => {
      const po: ChipComponentPo = await StoryPO.getComponentPO(page, ChipComponentPo);
      await expect(po.cross).toBeVisible();
    });
  });

  test.describe('when selectable', () => {
    test.beforeEach(StoryPO.open(storyBookCategory, storyBookStory, {
      type: 'selectable'
    }));

    test('does not show the cross', async ({page}) => {
      const po: ChipComponentPo = await StoryPO.getComponentPO(page, ChipComponentPo);
      await expect(po.cross).not.toBeVisible();
    });
  })


});
