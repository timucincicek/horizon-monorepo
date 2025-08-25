import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, Injector, Type } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Advice, Attentions, Direction, FavoriteReports, MarginPerCow, PageType, Widget, WidgetComponent, WidgetsApiService, WidgetType } from '@horizon/widgets';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [NgComponentOutlet],
  selector: 'farm-dashboard',
  templateUrl: './farm-dashboard.html',
  styleUrl: './farm-dashboard.scss',
})
export class FarmDashboard {
  #widgetsApiService = inject(WidgetsApiService)
  widgets = toSignal(this.#widgetsApiService.getWidgets(PageType.Dashboard), { initialValue: [] });
  leftWidgets = computed(() =>
    this.widgets().filter(w => w.Direction === Direction.Left)
  );
  mainWidgets = computed(() =>
    this.widgets().filter(w => w.Direction === Direction.Main)
  );
  componentMap: Record<WidgetType, Type<any> | null> = {
    [WidgetType.Advice]: Advice,
    [WidgetType.Task]: null,
    [WidgetType.Attentions]: Attentions,
    [WidgetType.IncomeOverFeedCost]: MarginPerCow,
    [WidgetType.FavoriteReports]: FavoriteReports,
    [WidgetType.FenceFeedHeight]: null,
    [WidgetType.LoadingAccuracy]: null,
    [WidgetType.MilkYieldsPrediction]: null,
    [WidgetType.ReProductionsPrediction]: null,
    [WidgetType.HerdPlan]: null,
    [WidgetType.DMIntake]: null,
    [WidgetType.Vector]: null,
    [WidgetType.ActualInformation]: null,
    [WidgetType.ReproductionCalendar]: null,
    [WidgetType.HealthIndex]: null,
    [WidgetType.CowRank]: null,
    [WidgetType.Notes]: null,
    [WidgetType.LactationCurve]: null,
    [WidgetType.BehaviorGraph]: null,
    [WidgetType.TotalConcentrate]: null,
    [WidgetType.MilkQuality]: null,
    [WidgetType.CowCount]: null,
    [WidgetType.HighestIncidence]: null,
    [WidgetType.BHB]: null,
    [WidgetType.CellarHeight]: null,
    [WidgetType.SphereReports]: null,
    [WidgetType.NCaptureInsights]: null
  };
  createInjector(widget: Widget) {
    return Injector.create({
      providers: [{
        provide: 'widgetData',
        useValue: widget
      }]
    });
  }
}
