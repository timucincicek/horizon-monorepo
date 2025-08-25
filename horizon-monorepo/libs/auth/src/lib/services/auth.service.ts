import { computed, inject, Injectable, signal } from '@angular/core';
import { UserSettingsService } from '@horizon/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  #userSettingsService = inject(UserSettingsService);
  isLoggedIn = computed(() => this.#userSettingsService.settings() ? true : false);
}