import { fetchFromAdzuna } from './adzunaService.js';
import { normalizeAdzunaJob } from '../utils/jobNormalizer.js';
import { filterJobs, sortJobs } from '../utils/jobFilter.js';
import { cacheService } from './cacheService.js';

/**
 * Searches and aggregates jobs from Adzuna API, applies normalization,
 * relevance and location matching, secondary filters, sorting, and pagination.
 */
export async function searchJobs({
  keyword = '',
  role = '',
  location = '',
  experience = '',
  jobType = '',
  workMode = '',
  salary = '',
  datePosted = '',
  sort = 'relevance',
  page = 1,
  limit = 20
} = {}) {
  const searchKeyword = (keyword || role || '').trim();
  const searchLocation = (location || '').trim();

  // Cache key based on primary search query
  const cacheKey = cacheService.generateKey(searchKeyword, searchLocation, { page: 1, limit: 50 });
  let normalizedJobs = cacheService.get(cacheKey);

  if (!normalizedJobs) {
    // Fetch raw jobs from Adzuna (fetching up to 50 to allow thorough filtering)
    const { results } = await fetchFromAdzuna({
      keyword: searchKeyword,
      location: searchLocation,
      page: 1,
      resultsPerPage: 50
    });

    // Normalize each genuine Adzuna job without adding fake fallbacks
    normalizedJobs = results
      .map(r => normalizeAdzunaJob(r))
      .filter(Boolean);

    // Cache the normalized base results for 15 minutes
    cacheService.set(cacheKey, normalizedJobs, 15);
  }

  // Apply all filters (location, relevance, workMode, jobType, experience, salary, datePosted)
  const filtered = filterJobs(normalizedJobs, {
    keyword: searchKeyword,
    location: searchLocation,
    jobType,
    workMode,
    experience,
    salary,
    datePosted
  });

  // Apply sorting (newest, salary_desc, salary_asc, relevance)
  const sorted = sortJobs(filtered, sort, searchKeyword);

  // Pagination
  const total = sorted.length;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const pageSize = Math.max(1, parseInt(limit, 10) || 20);
  const startIndex = (pageNum - 1) * pageSize;
  const paginatedJobs = sorted.slice(startIndex, startIndex + pageSize);

  return {
    success: true,
    query: {
      keyword: searchKeyword,
      location: searchLocation
    },
    total,
    jobs: paginatedJobs,
    page: pageNum,
    limit: pageSize,
    totalPages: Math.ceil(total / pageSize) || 1
  };
}

/**
 * Retrieves a single job by its ID.
 */
export async function getJobById(id) {
  if (!id) return null;

  // 1. Search in cache memory
  for (const item of cacheService.cache.values()) {
    if (item?.data && Array.isArray(item.data)) {
      const found = item.data.find(j => j.id === id || j.rawId === id || `adzuna_${j.rawId}` === id);
      if (found) return found;
    }
  }

  // 2. Fetch fresh from Adzuna as fallback
  const rawId = id.replace(/^adzuna_/, '');
  try {
    const { results } = await fetchFromAdzuna({ page: 1, resultsPerPage: 50 });
    const normalized = results.map(r => normalizeAdzunaJob(r)).filter(Boolean);
    const match = normalized.find(j => j.id === id || j.rawId === rawId);
    return match || null;
  } catch {
    return null;
  }
}
