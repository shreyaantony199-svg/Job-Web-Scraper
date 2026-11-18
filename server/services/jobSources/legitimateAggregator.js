import { fetchAdzunaJobs } from './adzuna.js';
import { deduplicateJobs } from '../../utils/deduplicateJobs.js';
import { matchesLocation } from '../../utils/locationMatcher.js';
import { matchesRole } from '../../utils/roleMatcher.js';

/**
 * Orchestrates multi-source job fetching, filtering, and normalization
 * Only active practical sources are included here.
 */
export async function aggregateJobs({ role = '', location = '', source = '', page = 1, limit = 20 } = {}) {
  const sourcesPromises = [fetchAdzunaJobs(role, location, page, limit).catch(err => {
    console.warn('Adzuna error:', err.message);
    return [];
  })];

  const results = await Promise.allSettled(sourcesPromises);
  let allJobs = [];

  for (const res of results) {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      allJobs.push(...res.value);
    }
  }

  // 1. Role matching filter
  if (role && role.trim()) {
    allJobs = allJobs.filter(job => matchesRole(job.title, job.description, role));
  }

  // 2. Location matching filter (STRICT)
  if (location && location.trim()) {
    allJobs = allJobs.filter(job => matchesLocation(job.location, location));
  }

  // 3. Deduplicate across sources
  const uniqueJobs = deduplicateJobs(allJobs);

  return uniqueJobs;
}

