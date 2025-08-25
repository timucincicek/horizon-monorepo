export interface FarmUserSettings {
    AccessToken:{
        ExpiresIn:number;
        Token:string;
    };
    Active: boolean;
    CountryId: number;
    CultureId: number;
    Currency: string;
    DateFormat: string;
    DefaultHerdId: number;
    FarmName: string;
    FarmSize: string;
    LanguageCode: string;
    LanguageId: number;
    LelyCenterMovexCode: string;
    LelyCenterName: string;
    MovexCode: string;
    RefreshToken: string;
    RoleId: number;
    ShowOnboarding: boolean;
    SubscriptionLevel: string;
    T4CVersion: string;
    TimeFormat: string;
    UserId: number;
    UtcOffset: string;
}