import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../../apps/horizon-monorepo/src/environments/environment';
import { ApiResponse } from '@horizon/core';
import { AdviceCount } from '../models/advice-count.model';

@Injectable({ providedIn: 'root' })
export class ModellingApiService {

    #base = environment.modellingApiUrl;
    #http = inject(HttpClient);

    getAdviceCount(): Observable<AdviceCount> {
        const serviceUrl = `${this.#base}/api/advice/farm/advice-count`;
        return this.#http.get<ApiResponse<AdviceCount>>(serviceUrl).pipe(map(res => res.Data));
    }

    getMarginBadge() {
        const serviceUrl = `${this.#base}api/margin/badge`;
        return this.#http.get<ApiResponse<number>>(serviceUrl).pipe(map(res => res.Data));
    }

}
