/**
 * In-memory Cache Service with TTL support
 */
class CacheService {
  constructor() {
    this.cache = new Map();
  }

  generateKey(role = '', location = '', filters = {}) {
    const cleanRole = (role || '').trim().toLowerCase();
    const cleanLoc = (location || '').trim().toLowerCase();
    const filterKey = JSON.stringify(filters);
    return `jobs:${cleanRole}:${cleanLoc}:${filterKey}`;
  }

  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }

    return item.data;
  }

  set(key, data, ttlMinutes = 15) {
    const expiry = Date.now() + ttlMinutes * 60 * 1000;
    this.cache.set(key, { data, expiry });
  }

  clear() {
    this.cache.clear();
  }
}

export const cacheService = new CacheService();

