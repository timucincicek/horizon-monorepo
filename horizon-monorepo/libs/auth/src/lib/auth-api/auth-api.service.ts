import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'apps/horizon-monorepo/src/environments/environment';
import { FarmUserSettings } from './auth-api.models';
import { ApiResponse } from '@horizon/core';

@Injectable({ providedIn: 'root' })
export class AuthApiService {

    #base = environment.apiUrl;
    #http = inject(HttpClient);

    login(
        username: string | null,
        password: string | null): Observable<ApiResponse<FarmUserSettings>> {
        return this.#http.post<any>(`${this.#base}/api/login/secure`,
            { UserName: username, Password: password }
        );
    }
}
