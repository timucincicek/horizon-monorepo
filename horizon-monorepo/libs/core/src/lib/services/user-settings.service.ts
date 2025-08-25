import { computed, effect, Injectable, signal } from '@angular/core';
import { FarmUserSettings } from '@horizon/auth'
import { StorageFactoryService, StorageKeys } from '@horizon/core';
import { environment } from 'apps/horizon-monorepo/src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class UserSettingsService {

    #settings = signal<FarmUserSettings | null>(null);

    settings = this.#settings.asReadonly();

    #licenseKey = signal<string>('');

    licenseKey = this.#licenseKey.asReadonly();

    accessToken = computed(() => this.#settings()?.AccessToken?.Token ?? environment.legacyToken);

    userId = computed(() => this.#settings()?.UserId ?? 0);

    cultureId = computed(() => this.#settings()?.CultureId ?? null);

    currency = computed(() => this.#settings()?.Currency ?? null);

    timeFormat = computed(() => this.#settings()?.TimeFormat ?? null);

    initialize(settings: FarmUserSettings): void {
        this.#settings.set(settings);
    }

    setLicenseKey(licensekey: string) {
        this.#licenseKey.set(licensekey);
    }

    constructor(
        private storageFactory: StorageFactoryService,
    ) {

        const srotedUserSettings = this.storageFactory.get('local').getObject<FarmUserSettings>(StorageKeys.UserSettings);
        if (srotedUserSettings) {
            this.#settings.set(srotedUserSettings);
        }

        const storedLicenseKey = this.storageFactory.get('local').getObject<string>(StorageKeys.LicenseKey);
        if (storedLicenseKey) {
            this.#licenseKey.set(storedLicenseKey);
        }

        effect(() => {
            const settings = this.#settings();
            if (settings) {
                this.storageFactory.get('local').setObject(StorageKeys.UserSettings, settings);
            }
        });

        effect(() => {
            const licenseKey = this.#licenseKey();
            if (licenseKey) {
                this.storageFactory.get('local').setObject(StorageKeys.LicenseKey, licenseKey);
            }
        });
    }

    clear(): void {
        this.#settings.set(null);
        this.#licenseKey.set('');
        this.storageFactory.get('local').removeItem(StorageKeys.UserSettings);
        this.storageFactory.get('local').removeItem(StorageKeys.LicenseKey);
    }

}
