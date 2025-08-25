import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, output } from '@angular/core';

@Component({
  selector: 'lely-checkbox',
  imports:[NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './checkbox.component.html',
})
export class CheckboxComponent {
  @Input({ required: true }) id!: string;
  @Input() label = '';
  @Input() isPartial = false;
  @Input() isDisabled = false;
  @Input() isDense = false;
  @Input() isChecked = false;
  readonly checkedChange = output<boolean>();

  onSectionClick(): void {
    if (this.isDisabled) {
      return;
    }
    this.isChecked = !this.isChecked;
    this.checkedChange.emit(this.isChecked);
  }
}
