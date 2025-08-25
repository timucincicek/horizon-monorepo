import { Injectable } from '@angular/core';
import { GenericStorageService } from './generic-storage-service';
import { InMemoryStorage } from './in-memory,storage';

export type StorageType = 'local' | 'session' | 'memory';

@Injectable({ providedIn: 'root' })
export class StorageFactoryService {
  private memorySvc  = new GenericStorageService(new InMemoryStorage());
  private localSvc   = new GenericStorageService(window.localStorage);
  private sessionSvc = new GenericStorageService(window.sessionStorage);

  get(type: StorageType): GenericStorageService {
    switch (type) {
      case 'session': return this.sessionSvc;
      case 'local':  return this.localSvc;
      case 'memory':
      default:        return this.memorySvc;
    }
  }
}
