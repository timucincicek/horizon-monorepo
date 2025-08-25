export class InMemoryStorage implements Storage {
  private data = new Map<string,string>();
  get length(): number { return this.data.size; }
  clear(): void            { this.data.clear(); }
  getItem(key: string): string|null { return this.data.get(key) ?? null; }
  key(i: number): string|null       { return Array.from(this.data.keys())[i] ?? null; }
  removeItem(key: string): void     { this.data.delete(key); }
  setItem(key: string, val: string): void { this.data.set(key, val); }
}
