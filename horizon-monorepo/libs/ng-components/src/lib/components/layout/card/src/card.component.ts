import {ChangeDetectionStrategy, Component, HostBinding, Input} from '@angular/core';

@Component({
  standalone:true,
  selector: 'lely-card',
  changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl: './card.component.html',
  host: {
    class: 'card',
  }
})
export class CardComponent {
  @HostBinding('class.card--borderless')
  _borderless: boolean = false

  @Input('borderless')
  set borderless(state: boolean | '') {
    this._borderless = state || state === '';
  };

  @Input() title: string | undefined;
}
