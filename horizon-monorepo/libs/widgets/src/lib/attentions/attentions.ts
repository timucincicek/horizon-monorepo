import { Component, computed, inject } from '@angular/core';
import { DeviceApiService } from "@horizon/data-access"
import { toSignal } from '@angular/core/rxjs-interop';
import { WidgetComponent } from '@horizon/widgets';
import { CardComponent, Icon, ListComponent, ListItemComponent } from '@horizon/ng-components';
import { UserSettingsService } from '@horizon/core';

@Component({
  selector: 'attentions-widget',
  imports: [WidgetComponent, ListComponent, ListItemComponent],
  templateUrl: './attentions.html',
})
export class Attentions {
  #deviceApiService = inject(DeviceApiService);
  attentions = toSignal(this.#deviceApiService.getAttentions(), {
    initialValue: []
  });
  totalCount = computed(() => this.attentions().reduce((sum, item) => sum + item.count, 0));
  readonly Icon = Icon;
}
