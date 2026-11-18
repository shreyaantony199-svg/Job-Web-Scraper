import { matchesLocation } from './locationMatcher.js';

/**
 * Role synonym definitions for semantic clustering.
 */
const ROLE_DEFINITIONS = [
  {
    targetKey: 'ai',
    triggers: ['\\bai\\b', 'artificial intelligence', 'machine learning', '\\bml\\b', 'genai', 'generative ai', '\\bllm\\b', 'deep learning'],
    synonyms: [
      'ai engineer', 'artificial intelligence', 'machine learning', 'ai/ml', 'ai / ml',
      'ml engineer', 'deep learning', 'generative ai', 'genai', 'llm', 'nlp',
      'computer vision', 'ai researcher', 'data scientist', 'applied scientist'
    ],
    negatives: ['uipath', 'rpa', 'accountant', 'human resources', 'hr executive', 'recruiter', 'sales executive', 'financial analyst']
  },
  {
    targetKey: 'data-analyst',
    triggers: ['data analyst', 'bi analyst', 'business intelligence', 'analytics'],
    synonyms: ['data analyst', 'business intelligence', 'bi analyst', 'analytics engineer', 'data analytics', 'reporting analyst', 'product analyst'],
    negatives: ['uipath', 'accountant', 'hr executive']
  },
  {
    targetKey: 'data-engineer',
    triggers: ['data engineer', 'big data', 'etl', 'data warehouse', 'spark'],
    synonyms: ['data engineer', 'big data engineer', 'etl developer', 'data platform engineer', 'spark developer'],
    negatives: ['sales executive', 'hr executive', 'accountant']
  },
  {
    targetKey: 'uipath',
    triggers: ['uipath', '\\brpa\\b', 'robotic process automation'],
    synonyms: ['uipath', 'rpa', 'robotic process automation', 'process automation', 'automation engineer'],
    negatives: ['data scientist', 'financial analyst', 'hr executive']
  },
  {
    targetKey: 'cybersecurity',
    triggers: ['cybersecurity', 'cyber security', 'information security', 'soc analyst', 'penetration tester'],
    synonyms: ['cybersecurity', 'cyber security', 'security analyst', 'soc analyst', 'infosec', 'penetration tester'],
    negatives: ['data analyst', 'sales executive', 'hr executive']
  },
  {
    targetKey: 'python',
    triggers: ['python', 'django', 'fastapi', 'flask'],
    synonyms: ['python developer', 'python engineer', 'backend python', 'django', 'fastapi', 'flask'],
    negatives: ['uipath', 'hr executive']
  },
  {
    targetKey: 'software-developer',
    triggers: ['software developer', 'software engineer', 'sde', 'full stack', 'backend developer', 'frontend developer'],
    synonyms: ['software developer', 'software engineer', 'sde', 'full stack', 'developer', 'frontend', 'backend', 'programmer'],
    negatives: ['accountant', 'recruiter', 'hr executive', 'sales executive']
  }
];

function testRegex(text, pattern) {
  const p = pattern.startsWith('\\b') ? pattern : `\\b${pattern}\\b`;
  return new RegExp(p, 'i').test(text);
}

/**
 * Checks whether a job is relevant to the given search term.
 * Balances precision with reasonable flexibility (Requirement 10).
 *
 * @param {Object} job
 * @param {string} searchTerm
 * @returns {boolean}
 */
export function isRelevantJob(job, searchTerm = '') {
  if (!searchTerm || !searchTerm.trim()) {
    return true; // No search term supplied
  }

  const cleanSearch = searchTerm.trim().toLowerCase();
  const cleanTitle = (job.title || '').toLowerCase();
  const cleanDesc = (job.description || '').toLowerCase();

  // 1. Direct title match
  if (cleanTitle.includes(cleanSearch)) {
    return true;
  }

  // 2. Check cluster definitions
  for (const cluster of ROLE_DEFINITIONS) {
    const isTriggered = cluster.triggers.some(t => testRegex(cleanSearch, t));
    if (isTriggered) {
      // If title explicitly has a conflicting title, reject
      if (cluster.negatives.some(neg => testRegex(cleanTitle, neg))) {
        return false;
      }
      // Check if title or description contains any cluster synonyms
      const matchesTitle = cluster.synonyms.some(syn => cleanTitle.includes(syn));
      if (matchesTitle) return true;

      // Check if title contains core keyword
      const matchesTrigger = cluster.triggers.some(t => testRegex(cleanTitle, t));
      if (matchesTrigger) return true;

      return false;
    }
  }

  // 3. Fallback: Token-based keyword matching (at least 50% words in title or description)
  const tokens = cleanSearch.split(/\s+/).filter(w => w.length > 2);
  if (tokens.length === 0) return true;

  const matchedTokensInTitle = tokens.filter(tok => cleanTitle.includes(tok));
  if (matchedTokensInTitle.length / tokens.length >= 0.5) {
    return true;
  }

  // Also check description
  const matchedTokensInDesc = tokens.filter(tok => cleanDesc.includes(tok));
  return matchedTokensInDesc.length === tokens.length;
}

/**
 * Filters normalized jobs against all user-applied filters.
 */
export function filterJobs(jobs = [], {
  keyword = '',
  location = '',
  jobType = '',
  workMode = '',
  experience = '',
  salary = '',
  datePosted = ''
} = {}) {
  let results = [...jobs];

  // 1. Relevance filter
  if (keyword && keyword.trim()) {
    results = results.filter(job => isRelevantJob(job, keyword));
  }

  // 2. Location filter
  if (location && location.trim() && location.toLowerCase() !== 'all') {
    results = results.filter(job => matchesLocation(job.location, location));
  }

  // 3. Work Mode filter: Remote, Hybrid, On-site
  if (workMode && workMode.trim() && workMode.toLowerCase() !== 'all') {
    const targetMode = workMode.trim().toLowerCase();
    results = results.filter(job => {
      const mode = (job.workMode || '').toLowerCase();
      if (targetMode === 'remote') {
        return mode === 'remote';
      }
      if (targetMode === 'hybrid') {
        return mode === 'hybrid';
      }
      if (targetMode === 'on-site' || targetMode === 'onsite') {
        return mode === 'on-site' || mode === 'onsite';
      }
      return mode.includes(targetMode);
    });
  }

  // 4. Job Type filter: Full-time, Part-time, Internship, Contract
  if (jobType && jobType.trim() && jobType.toLowerCase() !== 'all') {
    const targetType = jobType.trim().toLowerCase();
    results = results.filter(job => {
      const type = (job.jobType || '').toLowerCase();
      if (targetType === 'full-time') return type === 'full-time';
      if (targetType === 'part-time') return type === 'part-time';
      if (targetType === 'internship') return type === 'internship';
      if (targetType === 'contract') return type === 'contract';
      return type.includes(targetType);
    });
  }

  // 5. Experience filter: Freshers / 0–1, 1–3 years, 3–5 years, 5+ years
  if (experience && experience.trim() && experience.toLowerCase() !== 'all') {
    const targetExp = experience.trim().toLowerCase();
    results = results.filter(job => {
      const exp = (job.experience || '').toLowerCase();
      const expRaw = (job.experienceRaw || '').toLowerCase();
      if (targetExp.includes('0-1') || targetExp.includes('0–1') || targetExp.includes('fresher')) {
        return exp.includes('0–1') || exp.includes('0-1') || expRaw.includes('fresher') || expRaw.includes('0–1');
      }
      if (targetExp.includes('1-3') || targetExp.includes('1–3')) {
        return exp.includes('1–3') || exp.includes('1-3') || expRaw.includes('1–3');
      }
      if (targetExp.includes('3-5') || targetExp.includes('3–5')) {
        return exp.includes('3–5') || exp.includes('3-5') || expRaw.includes('3–5');
      }
      if (targetExp.includes('5+')) {
        return exp.includes('5+') || expRaw.includes('5+');
      }
      return true;
    });
  }

  // 6. Salary filter: 0–3 LPA, 3–6 LPA, 6–10 LPA, 10+ LPA
  if (salary && salary.trim() && salary.toLowerCase() !== 'all') {
    const targetSal = salary.trim().toLowerCase();
    results = results.filter(job => {
      const lpa = job.avgLpa !== null ? job.avgLpa : job.minLpa;
      if (lpa === null || lpa === undefined) {
        return false; // Only include jobs with real disclosed salary for range filtering (Requirement 16)
      }

      if (targetSal === '0-3' || targetSal === '0–3' || targetSal === '0-3 lpa' || targetSal === '0–3 lpa') {
        return lpa <= 3;
      }
      if (targetSal === '3-6' || targetSal === '3–6' || targetSal === '3-6 lpa' || targetSal === '3–6 lpa') {
        return lpa >= 3 && lpa <= 6;
      }
      if (targetSal === '6-10' || targetSal === '6–10' || targetSal === '6-10 lpa' || targetSal === '6–10 lpa') {
        return lpa >= 6 && lpa <= 10;
      }
      if (targetSal === '10+' || targetSal === '10+ lpa' || targetSal === '10') {
        return lpa >= 10;
      }
      return true;
    });
  }

  // 7. Date Posted filter: Today, Last 3 days, Last 7 days, Last 30 days
  if (datePosted && datePosted.trim() && datePosted.toLowerCase() !== 'all') {
    const targetDate = datePosted.trim().toLowerCase();
    const now = new Date();
    results = results.filter(job => {
      if (!job.created) return true;
      const createdDate = new Date(job.created);
      const diffMs = now - createdDate;
      const diffDays = diffMs / (1000 * 60 * 60 * 24);

      if (targetDate === 'today' || targetDate === '1') {
        return diffDays <= 1;
      }
      if (targetDate.includes('3')) {
        return diffDays <= 3;
      }
      if (targetDate.includes('7')) {
        return diffDays <= 7;
      }
      if (targetDate.includes('30')) {
        return diffDays <= 30;
      }
      return true;
    });
  }

  return results;
}

/**
 * Sorts jobs by 'newest', 'salary_desc', 'salary_asc', or 'relevance' (Requirement 17).
 */
export function sortJobs(jobs = [], sortBy = 'relevance', searchTerm = '') {
  const list = [...jobs];
  const mode = (sortBy || 'relevance').toLowerCase();

  if (mode === 'newest') {
    return list.sort((a, b) => new Date(b.created || 0) - new Date(a.created || 0));
  }

  if (mode === 'salary_desc' || mode === 'salary-high') {
    return list.sort((a, b) => {
      const aVal = a.maxLpa || a.minLpa || -1;
      const bVal = b.maxLpa || b.minLpa || -1;
      return bVal - aVal;
    });
  }

  if (mode === 'salary_asc' || mode === 'salary-low') {
    return list.sort((a, b) => {
      const aVal = a.minLpa !== null ? a.minLpa : 999999;
      const bVal = b.minLpa !== null ? b.minLpa : 999999;
      return aVal - bVal;
    });
  }

  // Relevance sorting
  if (mode === 'relevance' && searchTerm && searchTerm.trim()) {
    const term = searchTerm.trim().toLowerCase();
    return list.sort((a, b) => {
      const aTitle = (a.title || '').toLowerCase();
      const bTitle = (b.title || '').toLowerCase();

      // Exact title match gets highest priority
      if (aTitle === term && bTitle !== term) return -1;
      if (bTitle === term && aTitle !== term) return 1;

      // Title starts with term
      if (aTitle.startsWith(term) && !bTitle.startsWith(term)) return -1;
      if (bTitle.startsWith(term) && !aTitle.startsWith(term)) return 1;

      // Title contains term
      if (aTitle.includes(term) && !bTitle.includes(term)) return -1;
      if (bTitle.includes(term) && !aTitle.includes(term)) return 1;

      return 0;
    });
  }

  return list;
}
