import { NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  forwardRef,
  Input,
  Output,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  imports: [NgClass],
  selector: 'lely-password',
  templateUrl: './password.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PasswordComponent),
    multi: true,
  }]
})
export class PasswordComponent implements ControlValueAccessor {
  @Input() isHelperTextVisible = false;
  @Input() isInvalid = false;
  @Input() isDisabled = false;
  @Input() placeholder = ' ';
  @Output() onInput = new EventEmitter<string>();
  @Output() onChange = new EventEmitter<string>();
  @Output() onButtonClick = new EventEmitter<void>();

  value = '';
  isPasswordVisible = false;

  private onChangeFn = (val: string) => {};
  private onTouchedFn = () => {};

  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChangeFn = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouchedFn = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  changePasswordVisiblity() {
    this.isPasswordVisible = !this.isPasswordVisible;
    this.onButtonClick.emit();
  }

  handleInput(event: Event) {
    const newValue = (event.target as HTMLInputElement).value;
    this.value = newValue;
    this.onInput.emit(newValue);
    this.onChangeFn(newValue);
  }

  handleBlur() {
    this.onTouchedFn();
    this.onChange.emit(this.value);
  }
}
