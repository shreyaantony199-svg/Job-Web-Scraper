import axios from 'axios';
import { config } from '../config/index.js';

/**
 * Adzuna API Service
 * Official External Job Data Provider for Job Web Scraper
 */
export async function fetchFromAdzuna({ keyword = '', location = '', page = 1, resultsPerPage = 50 } = {}) {
  const appId = config.adzunaAppId;
  const appKey = config.adzunaAppKey;

  if (!appId || !appKey || appId === 'YOUR_ADZUNA_APP_ID') {
    console.warn('[AdzunaService] Missing or unconfigured ADZUNA_APP_ID or ADZUNA_APP_KEY');
    return { results: [], count: 0 };
  }

  const safePage = Math.max(1, parseInt(page, 10) || 1);
  const safePerPage = Math.min(50, Math.max(1, parseInt(resultsPerPage, 10) || 50));

  const url = `https://api.adzuna.com/v1/api/jobs/in/search/${safePage}`;
  const params = {
    app_id: appId,
    app_key: appKey,
    results_per_page: safePerPage,
    'content-type': 'application/json'
  };

  if (keyword && keyword.trim()) {
    params.what = keyword.trim();
  }
  if (location && location.trim()) {
    params.where = location.trim();
  }

  try {
    let response;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        response = await axios.get(url, { params, timeout: 9000 });
        break;
      } catch (err) {
        if (attempt === 1 || ![429, 502, 503, 504].includes(err.response?.status)) {
          throw err;
        }
      }
    }

    const data = response?.data || {};
    return {
      results: Array.isArray(data.results) ? data.results : [],
      count: typeof data.count === 'number' ? data.count : 0
    };
  } catch (error) {
    console.warn(`[AdzunaService] API request failed (${error.response?.status || error.code || 'UNKNOWN'}): ${error.message}`);
    // Safe error propagation - do not leak keys or system internals
    throw new Error('Failed to fetch jobs from Adzuna service.');
  }
}
