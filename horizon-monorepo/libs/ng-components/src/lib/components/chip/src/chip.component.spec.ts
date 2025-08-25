import {ChipComponent} from './chip.component';
import {configureComponentModule} from '@lely/jest';
import {Icon} from '../../../models/icons.enum';

describe('Chip Component', () => {
  let _component: any;
  let component: ChipComponent;
  let element: HTMLElement;

  beforeEach(async () => {
    ({component, element} = await configureComponentModule(ChipComponent));
    _component = component;
  });

  describe('type', () => {
    it('should have chip class by default', () => {
      expect(element).toHaveClass('chip')
    });

    describe('inverse', () => {
      it('is off by default.', () => {
        expect(element).not.toHaveClass('chip--inverse')
      });

      it('can be turned on.', () => {
        component.inverse = true;
        expect(element).toHaveClass('chip--inverse')
      });
    });


    describe('type', () => {
      it('is dismissible by default', () => {
        expect(component.type).toEqual('dismissible');
      });

      it('shows cross when dismissible.', () => {
        expect(element.querySelector('i')).toHaveClass(`lely-icon-${Icon.Close}`);
      });

      it('calls onDismissed event when clicked.', () => {
        const dismissHandlerSpy: jest.SpyInstance = jest.spyOn(component.onDismissedEmitter, "emit");
        _component.clickHandler();
        expect(dismissHandlerSpy).toHaveBeenCalled();
      });

      it('does not show cross when selectable.', () => {
        component.type = "selectable";
        expect(element.querySelector('i')).toBeNull();
      });

      it('has a hidden checkbox when selectable.', () => {
        component.type = "selectable";
        expect(element.querySelector('input')).not.toBeNull();
      });

      it('calls the change emitter on click.', () => {
        const changeEmitterSpy: jest.SpyInstance = jest.spyOn(component.changeEmitter, "emit");
        component.type = "selectable";
        _component.clickHandler();
        expect(changeEmitterSpy).toHaveBeenCalledWith(true);
      });

      it('calls the select emitter on click.', () => {
        const selectEmitterSpy: jest.SpyInstance = jest.spyOn(component.selectEmitter, "emit");
        component.type = "selectable";
        _component.clickHandler();
        expect(selectEmitterSpy).toHaveBeenCalledWith(true);
        selectEmitterSpy.mockReset();
        _component.clickHandler();
        expect(selectEmitterSpy).toHaveBeenCalledWith(false);
      });
    });
  });
});
