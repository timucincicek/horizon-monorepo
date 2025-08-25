import { Component, computed, inject } from '@angular/core';
import { ModellingApiService } from "@horizon/data-access"
import { toSignal } from '@angular/core/rxjs-interop';
import { WidgetComponent } from '@horizon/widgets';
import { CardComponent, Icon } from '@horizon/ng-components';
import { UserSettingsService } from '@horizon/core';

@Component({
  selector: 'margin-per-cow-widget',
  imports: [WidgetComponent, CardComponent],
  templateUrl: './margin-per-cow.html',
})
export class MarginPerCow {
  #modellingApiService = inject(ModellingApiService);
  #userSettingsService = inject(UserSettingsService);
  marginValue = toSignal(this.#modellingApiService.getMarginBadge(), {
    initialValue: 0
  });
  calculatedMarginValue = computed(() => `${this.#userSettingsService.currency()} ${this.marginValue().toFixed(2)}`)
  readonly Icon = Icon;

  /*   adviceCounts = toSignal(this.#modellingApiService.getAdviceCount(), {
      initialValue: {
        GenericAdviceCount: 0,
        KetosisAdviceCount: 0,
        MilkingFailureAdviceCount: 0
      }
    });
    totalCount = computed(() =>
      this.adviceCounts().GenericAdviceCount +
      this.adviceCounts().KetosisAdviceCount +
      this.adviceCounts().MilkingFailureAdviceCount
    );
    adviceItems = computed(() => {
      const counts = this.adviceCounts();
      return [
        { count: counts.GenericAdviceCount, label: 'Beta advices', icon: Icon.Close },
        { count: counts.KetosisAdviceCount, label: 'Ketosis', icon: Icon.Medicine },
        { count: counts.MilkingFailureAdviceCount, label: 'Failure reduction', icon: Icon.Close },
      ].filter(item => item.count > 0);
    });
    onTileClicked(param: any) {
      console.log(param);
    } */
}
