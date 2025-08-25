/**
 * A minimal API for key/value storage.
 */
export abstract class StorageService {
    /** Store the given string value under key */
    abstract setItem(key: string, value: string): void;
  
    /** Retrieve the string value for key, or null if missing */
    abstract getItem(key: string): string | null;
  
    /** Remove the entry for key */
    abstract removeItem(key: string): void;
  
    /** Clear all entries */
    abstract clear(): void;
  
    /** Convenience: JSON-stringify an object */
    setObject?<T>(key: string, data: T): void;
  
    /** Convenience: JSON-parse an object */
    getObject?<T>(key: string): T | null;
  }
  