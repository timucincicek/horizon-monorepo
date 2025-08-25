/** Which dashboard this widget belongs to */
export enum Dashboard {
    None,
    Farm,
    Milking,
    Feeding,
    Reproduction,
    Health,
    Manure
}

/** Which direction the widget panel should open/align */
export enum Direction {
    Left = 1,
    Main
}

/** Which page type groups this widget */
export enum PageType {
    Dashboard = 1,
    Cowcard
}

export enum WidgetType {
    Task = 1,
    Advice,
    Attentions,
    IncomeOverFeedCost,
    FavoriteReports,
    FenceFeedHeight,
    LoadingAccuracy,
    MilkYieldsPrediction,
    ReProductionsPrediction,
    HerdPlan,
    DMIntake,
    Vector,
    ActualInformation,
    ReproductionCalendar,
    HealthIndex,
    CowRank,
    Notes,
    LactationCurve,
    BehaviorGraph,
    TotalConcentrate,
    MilkQuality,
    CowCount,
    HighestIncidence,
    BHB,
    CellarHeight,
    SphereReports,
    NCaptureInsights
}

/** A single widget as returned by the API */
export interface Widget {
    Id: number;
    Name: string;
    Dashboard: Dashboard;
    Direction: Direction;
    PageType: PageType;
    WidgetType: WidgetType;
    SortOrder: number;
    UserId: number;
}
