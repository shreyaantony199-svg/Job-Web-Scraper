/**
 * Semantic role clusters mapping user searches to related industry roles and keywords
 */
const ROLE_CLUSTERS = [
  {
    identifiers: ['\\bai\\b', 'artificial intelligence', 'machine learning', '\\bml\\b', 'genai', 'generative ai', '\\bllm\\b', 'deep learning'],
    synonyms: [
      'ai engineer',
      'artificial intelligence engineer',
      'machine learning engineer',
      'ai/ml engineer',
      'ai / ml engineer',
      'ml engineer',
      'deep learning engineer',
      'generative ai engineer',
      'genai engineer',
      'llm engineer',
      'nlp engineer',
      'computer vision engineer',
      'ai researcher',
      'data scientist',
      'applied scientist',
      'ai solutions architect'
    ],
    mandatoryKeywords: ['\\bai\\b', 'artificial intelligence', 'machine learning', '\\bml\\b', 'deep learning', 'genai', '\\bllm\\b', 'nlp', 'computer vision'],
    excludedTitles: ['uipath', 'rpa', 'data analyst', 'business analyst', 'qa engineer', 'frontend']
  },
  {
    identifiers: ['uipath', '\\brpa\\b', 'robotic process automation'],
    synonyms: [
      'uipath developer',
      'rpa developer',
      'robotic process automation developer',
      'uipath engineer',
      'rpa engineer',
      'uipath architect',
      'process automation developer',
      'automation engineer'
    ],
    mandatoryKeywords: ['uipath', '\\brpa\\b', 'robotic process automation'],
    excludedTitles: ['data scientist', 'full stack']
  },
  {
    identifiers: ['python', 'django', 'fastapi', 'flask'],
    synonyms: [
      'python developer',
      'python backend developer',
      'python engineer',
      'backend engineer - python',
      'software engineer - python',
      'django developer',
      'fastapi developer',
      'full stack python developer'
    ],
    mandatoryKeywords: ['python', 'django', 'fastapi', 'flask'],
    excludedTitles: ['uipath', 'data analyst']
  },
  {
    identifiers: ['data analyst', 'bi analyst', 'business intelligence', 'analytics'],
    synonyms: [
      'data analyst',
      'business intelligence analyst',
      'bi analyst',
      'analytics engineer',
      'junior data analyst',
      'senior data analyst',
      'data analytics specialist',
      'reporting analyst',
      'product analyst'
    ],
    mandatoryKeywords: ['data analyst', '\\bbi analyst\\b', 'business intelligence', 'analytics'],
    excludedTitles: ['uipath', 'frontend']
  },
  {
    identifiers: ['full stack', 'fullstack', 'mern', 'mean'],
    synonyms: [
      'full stack developer',
      'full stack engineer',
      'fullstack developer',
      'mern stack developer',
      'software engineer - full stack'
    ],
    mandatoryKeywords: ['full stack', 'fullstack', 'mern', 'mean'],
    excludedTitles: []
  },
  {
    identifiers: ['frontend', 'react', 'front end', 'ui developer'],
    synonyms: [
      'frontend developer',
      'front end engineer',
      'react developer',
      'ui developer',
      'web developer'
    ],
    mandatoryKeywords: ['frontend', 'front end', 'react', 'ui developer'],
    excludedTitles: []
  }
];

function testRegexKeyword(text, keyword) {
  const pattern = keyword.startsWith('\\b') ? keyword : `\\b${keyword}\\b`;
  return new RegExp(pattern, 'i').test(text);
}

/**
 * Checks if a job title or description semantically matches the searched role.
 *
 * @param {string} jobTitle
 * @param {string} jobDescription
 * @param {string} searchRole
 * @returns {boolean}
 */
export function matchesRole(jobTitle = '', jobDescription = '', searchRole = '') {
  if (!searchRole || !searchRole.trim()) {
    return true; // No role filter specified
  }

  const cleanSearch = searchRole.trim().toLowerCase();
  const cleanTitle = (jobTitle || '').toLowerCase();

  // Direct title match
  if (cleanTitle.includes(cleanSearch)) {
    return true;
  }

  // Find if search falls into any defined role cluster
  for (const cluster of ROLE_CLUSTERS) {
    const searchMatchesCluster = cluster.identifiers.some(id => testRegexKeyword(cleanSearch, id));

    if (searchMatchesCluster) {
      // If title explicitly belongs to an excluded role, reject
      if (cluster.excludedTitles?.some(ex => cleanTitle.includes(ex))) {
        return false;
      }

      // Check if job title matches any synonym in cluster
      const titleMatchesSynonym = cluster.synonyms.some(syn => cleanTitle.includes(syn));
      if (titleMatchesSynonym) {
        return true;
      }

      // Check if job title contains mandatory keywords with boundary checks
      const titleMatchesKeyword = cluster.mandatoryKeywords.some(kw => testRegexKeyword(cleanTitle, kw));
      if (titleMatchesKeyword) {
        return true;
      }

      // If search matched this specific cluster but title doesn't match, reject
      return false;
    }
  }

  // Fallback: word-by-word token matching for custom roles
  const searchTokens = cleanSearch.split(/\s+/).filter(w => w.length > 2);
  if (searchTokens.length === 0) return true;

  const matchedTokens = searchTokens.filter(token => cleanTitle.includes(token));
  return (matchedTokens.length / searchTokens.length) >= 0.5;
}

