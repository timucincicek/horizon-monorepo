import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { environment } from '../../../../../apps/horizon-monorepo/src/environments/environment';
import { ApiResponse } from '@horizon/core';
import { AdviceCount } from '../models/advice-count.model';
import { Attention } from '../models/attention.model';
import { ATTENTION_LIST } from '../dummy-data/attention-list';
import { FAVORITE_REPORT_LIST } from '../dummy-data/report-list';
import { FavoriteReport } from '../models/favorite-report.model';

@Injectable({ providedIn: 'root' })
export class ReportApiService {

    #base = environment.apiUrl;
    #http = inject(HttpClient);

    getFavoriteReports(): Observable<FavoriteReport[]> {
        const serviceUrl = `${this.#base}/api/reports/favorite-reports`;
        //return this.#http.get<ApiResponse<Attention>>(serviceUrl).pipe(map(res => res.Data));
        return of([...FAVORITE_REPORT_LIST]);
        /*  return this.#http.get<ApiResponse<any>>(serviceUrl).pipe(map(res => res.Data)); */
    }
}
