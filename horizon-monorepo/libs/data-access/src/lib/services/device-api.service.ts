import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { environment } from '../../../../../apps/horizon-monorepo/src/environments/environment';
import { ApiResponse } from '@horizon/core';
import { AdviceCount } from '../models/advice-count.model';
import { Attention } from '../models/attention.model';
import { ATTENTION_LIST } from '../dummy-data/attention-list';

@Injectable({ providedIn: 'root' })
export class DeviceApiService {

    #base = environment.apiUrl;
    #http = inject(HttpClient);

    getAttentions(): Observable<Attention[]> {
        const serviceUrl = `${this.#base}/api/device/attentions`;
        //return this.#http.get<ApiResponse<Attention>>(serviceUrl).pipe(map(res => res.Data));
        return of([...ATTENTION_LIST]);
        /*  return this.#http.get<ApiResponse<any>>(serviceUrl).pipe(map(res => res.Data)); */
    }
}
