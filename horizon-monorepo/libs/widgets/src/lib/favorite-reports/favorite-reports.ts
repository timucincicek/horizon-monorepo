import { Component, computed, inject } from '@angular/core';
import { ModellingApiService, ReportApiService } from "@horizon/data-access"
import { toSignal } from '@angular/core/rxjs-interop';
import { WidgetComponent } from '@horizon/widgets';
import { CardComponent, Icon, ListComponent, ListItemComponent } from '@horizon/ng-components';
import { UserSettingsService } from '@horizon/core';

@Component({
  selector: 'favorite-reports-widget',
  imports: [WidgetComponent, ListComponent,ListItemComponent],
  templateUrl: './favorite-reports.html',
})
export class FavoriteReports {
  #reportApiService = inject(ReportApiService);
  favoriteReports = toSignal(this.#reportApiService.getFavoriteReports(), {
    initialValue: []
  });
  readonly Icon = Icon;
}
