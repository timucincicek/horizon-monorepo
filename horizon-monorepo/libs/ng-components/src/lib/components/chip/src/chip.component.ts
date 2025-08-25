import {ChangeDetectionStrategy, Component, EventEmitter, HostBinding, HostListener, Input, Output} from '@angular/core';

@Component({
  selector: 'lely-chip',
  changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl: './chip.component.html',
  host: {
    class: 'chip'
  }
})
export class ChipComponent {
  @Input() disabled: boolean | null = null;
  @HostBinding('class.chip--inverse')
  @Input() inverse: boolean | '' = false;
  @Input() label: string = '';
  @Input() selected: boolean = false;
  @Input() type: 'dismissible' | 'selectable' = 'dismissible';

  @Output('selected')
  selectEmitter: EventEmitter<boolean> = new EventEmitter();

  @Output('change')
  changeEmitter: EventEmitter<boolean> = new EventEmitter();

  @Output('onDismissed')
  onDismissedEmitter: EventEmitter<void> = new EventEmitter();

  @HostListener('click')
  protected clickHandler() {
    if(this.type === 'dismissible') {
      this.onDismissedEmitter.emit();
    } else if (this.type === 'selectable') {
      this.selected = !this.selected;
      this.selectEmitter.emit(this.selected);
      this.changeEmitter.emit(this.selected);
    }
  }
}
