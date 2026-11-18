import axios from 'axios';
import { config } from '../../config/index.js';
import { normalizeJob } from '../../utils/normalizeJob.js';

/**
 * Adzuna API Source Adapter
 */
export async function fetchAdzunaJobs(role = '', location = '', page = 1, resultsPerPage = 20) {
  const appId = config.adzunaAppId;
  const appKey = config.adzunaAppKey;

  if (!appId || !appKey || appId === 'YOUR_ADZUNA_APP_ID') {
    return [];
  }

  const request = () => axios.get(`https://api.adzuna.com/v1/api/jobs/in/search/${Math.max(1, Number(page) || 1)}`, {
    params: {
      app_id: appId,
      app_key: appKey,
      results_per_page: Math.min(50, Math.max(1, Number(resultsPerPage) || 20)),
      what: role,
      where: location
    },
    timeout: 8000
  });

  try {
    let response;
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        response = await request();
        break;
      } catch (error) {
        if (attempt === 1 || ![429, 502, 503, 504].includes(error.response?.status)) throw error;
      }
    }

    const results = response.data?.results || [];
    return results.map(r => normalizeJob({
      id: `adzuna_${r.id}`,
      title: r.title?.replace(/<\/?[^>]+(>|$)/g, ''),
      company: r.company?.display_name,
      location: r.location?.display_name || location,
      salary: r.salary_min && r.salary_max ? `₹${(r.salary_min / 100000).toFixed(1)} - ₹${(r.salary_max / 100000).toFixed(1)} LPA` : '',
      jobType: r.contract_time === 'full_time' ? 'Full-time' : 'Part-time',
      description: r.description?.replace(/<\/?[^>]+(>|$)/g, ''),
      source: 'Adzuna',
      sourceUrl: `https://www.adzuna.in/details/${r.id}`,
      postedDate: 'Recently posted'
    }, 'Adzuna'));
  } catch (error) {
    console.warn(`Adzuna API error: ${error.message}`);
    return [];
  }
}

