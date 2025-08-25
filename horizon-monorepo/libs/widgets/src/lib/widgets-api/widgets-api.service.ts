import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ApiResponse, UserSettingsService } from '@horizon/core';
import { map, Observable } from 'rxjs';
import { Dashboard, PageType, Widget } from '../widgets.models';
import { environment } from 'apps/horizon-monorepo/src/environments/environment';

@Injectable({ providedIn: 'root' })
export class WidgetsApiService {
    #http = inject(HttpClient);
    #userSettingsService = inject(UserSettingsService);

    getWidgets(pageType: PageType, dashboard?: Dashboard): Observable<Widget[]>{
        const serviceUrl = `${environment.apiUrl}/api/widgets`;
        let params: HttpParams = new HttpParams().set(
            'userId',
            this.#userSettingsService.userId()
        ).set('pageType', pageType);
        if (dashboard) {
            params = params.set('dashboard', dashboard);
        }
        return this.#http.get<ApiResponse<Widget[]>>(serviceUrl, { params }).pipe(map(res => res.Data));
    }
    
}
