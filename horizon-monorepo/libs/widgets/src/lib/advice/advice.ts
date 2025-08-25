import { Component, computed, inject } from '@angular/core';
import { ModellingApiService } from "@horizon/data-access"
import { toSignal } from '@angular/core/rxjs-interop';
import { WidgetComponent } from '@horizon/widgets';
import { Icon, TileComponent } from '@horizon/ng-components';

@Component({
  selector: 'advice-widget',
  imports: [WidgetComponent, TileComponent],
  templateUrl: './advice.html',
})
export class Advice {
  #modellingApiService = inject(ModellingApiService);
  adviceCounts = toSignal(this.#modellingApiService.getAdviceCount(), {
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
  readonly Icon = Icon;
  onTileClicked(param: any) {
    console.log(param);
  }
}
