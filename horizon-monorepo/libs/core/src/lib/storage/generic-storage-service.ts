import { StorageService } from "./storage-service";

export class GenericStorageService implements StorageService {
    constructor(private storage: Storage) { }

    setItem(key: string, value: string): void {
        this.storage.setItem(key, value);
    }

    getItem(key: string): string | null {
        return this.storage.getItem(key);
    }

    removeItem(key: string): void {
        this.storage.removeItem(key);
    }

    clear(): void {
        this.storage.clear();
    }

    setObject<T>(k: string, data: T): void {
        this.setItem(k, JSON.stringify(data));
    }

    getObject<T>(k: string): T | null {
        const json = this.getItem(k);
        return json ? JSON.parse(json) as T : null;
    }
}
