import { NgClass } from "@angular/common";
import { ChangeDetectionStrategy, Component, EventEmitter, forwardRef, Input, Output } from "@angular/core";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'lely-input',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './input.component.html',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputComponent),
    multi: true,
  }],
})
export class InputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() isDisabled = false;
  @Input() isInvalid = false;
  @Input() isHelperTextVisible = false;

  @Output() onInput = new EventEmitter<string>();
  @Output() onChangeOutput = new EventEmitter<string>();

  value = '';

  private onChange = (val: string) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    console.log(value);
    this.value = value || '';
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  handleInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.value = val;

    this.onChange(val); 
    this.onInput.emit(val);
  }

  handleBlur() {
    this.onTouched();
    this.onChangeOutput.emit(this.value); 
  }
}
