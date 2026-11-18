import { normalizeLocation } from './locationMatcher.js';

/**
 * Strips HTML tags safely from string.
 */
function stripHtml(str = '') {
  if (!str || typeof str !== 'string') return '';
  return str.replace(/<\/?[^>]+(>|$)/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Calculates human readable relative time from ISO created date.
 */
function getRelativeDate(isoDateString) {
  if (!isoDateString) return 'Recently posted';
  const createdDate = new Date(isoDateString);
  if (isNaN(createdDate.getTime())) return 'Recently posted';

  const now = new Date();
  const diffMs = now - createdDate;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 24) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 30) return `${diffDays} days ago`;
  const diffMonths = Math.floor(diffDays / 30);
  return diffMonths === 1 ? '1 month ago' : `${diffMonths} months ago`;
}

/**
 * Extracts work mode strictly from title, description and location.
 * Possible values: 'Remote', 'Hybrid', 'On-site', 'Unknown'
 */
function classifyWorkMode(title = '', description = '', location = '') {
  const combined = `${title} ${description} ${location}`.toLowerCase();

  if (/\b(remote|work from home|wfh|telecommute|work-from-home)\b/.test(combined)) {
    return 'Remote';
  }
  if (/\b(hybrid|flexible work|hybrid model)\b/.test(combined)) {
    return 'Hybrid';
  }
  if (/\b(on[- ]?site|in[- ]?office|office based|at location)\b/.test(combined)) {
    return 'On-site';
  }

  // If a specific city is explicitly given without remote keywords, classify as On-site
  if (location && location.trim().length > 0) {
    return 'On-site';
  }

  return 'Unknown';
}

/**
 * Classifies job type from Adzuna metadata & text.
 * Possible values: 'Full-time', 'Part-time', 'Contract', 'Internship', 'Unknown'
 */
function classifyJobType(contractTime = '', contractType = '', title = '', description = '') {
  const text = `${title} ${description}`.toLowerCase();

  if (/\b(intern|internship|trainee)\b/.test(text)) {
    return 'Internship';
  }
  if (contractType === 'contract' || /\b(contract|contractor|freelance|consultant)\b/.test(text)) {
    return 'Contract';
  }
  if (contractTime === 'part_time' || /\b(part[- ]?time)\b/.test(text)) {
    return 'Part-time';
  }
  if (contractTime === 'full_time' || contractType === 'permanent' || /\b(full[- ]?time|permanent)\b/.test(text)) {
    return 'Full-time';
  }

  return 'Unknown';
}

/**
 * Classifies experience strictly from text.
 * Possible values:
 * - 'Freshers / 0–1'
 * - '1–3 years'
 * - '3–5 years'
 * - '5+ years'
 * - 'Unknown'
 */
function classifyExperience(title = '', description = '') {
  const text = `${title} ${description}`.toLowerCase();

  // Freshers / 0-1
  if (/\b(fresher|freshers|entry[- ]level|0[-–]1\s*(?:year|yr|years|yrs)?|0[-–]2\s*(?:year|yr|years|yrs)?)\b/.test(text)) {
    return 'Freshers / 0–1';
  }
  // 1-3 years
  if (/\b(1[-–]3|1[-–]2|2[-–]3|2[-–]4|1\+|2\+)\s*(?:years?|yrs?)\b/.test(text)) {
    return '1–3 years';
  }
  // 3-5 years
  if (/\b(3[-–]5|3[-–]4|4[-–]5|3\+|4\+)\s*(?:years?|yrs?)\b/.test(text)) {
    return '3–5 years';
  }
  // 5+ years
  if (/\b(5\+|5[-–]\d+|6\+|7\+|8\+|10\+|senior|lead|principal|architect|staff)\b/.test(text)) {
    return '5+ years';
  }

  return 'Unknown';
}

/**
 * Normalizes Adzuna salary into clean display string and numerical LPA values.
 * Never invents salaries.
 */
function normalizeSalary(salaryMin, salaryMax) {
  const hasMin = typeof salaryMin === 'number' && salaryMin > 0;
  const hasMax = typeof salaryMax === 'number' && salaryMax > 0;

  if (!hasMin && !hasMax) {
    return {
      display: 'Salary not disclosed',
      minNumeric: null,
      maxNumeric: null,
      minLpa: null,
      maxLpa: null,
      avgLpa: null
    };
  }

  // Annual salary in INR -> LPA (Lakhs Per Annum)
  const minLpa = hasMin ? Number((salaryMin / 100000).toFixed(1)) : null;
  const maxLpa = hasMax ? Number((salaryMax / 100000).toFixed(1)) : null;
  const avgLpa = minLpa && maxLpa ? (minLpa + maxLpa) / 2 : (minLpa || maxLpa);

  let display = '';
  if (hasMin && hasMax) {
    display = minLpa === maxLpa ? `₹${minLpa} LPA` : `₹${minLpa}–${maxLpa} LPA`;
  } else if (hasMin) {
    display = `₹${minLpa}+ LPA`;
  } else {
    display = `Up to ₹${maxLpa} LPA`;
  }

  return {
    display,
    minNumeric: salaryMin,
    maxNumeric: salaryMax,
    minLpa,
    maxLpa,
    avgLpa
  };
}

/**
 * Extracts authentic skills found in title/description.
 */
function extractSkills(text = '') {
  const COMMON_SKILLS = [
    'Python', 'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow',
    'Generative AI', 'NLP', 'Computer Vision', 'LLM', 'LangChain',
    'Data Analysis', 'SQL', 'PostgreSQL', 'MongoDB', 'Power BI', 'Tableau',
    'Java', 'Spring Boot', 'JavaScript', 'TypeScript', 'React', 'Node.js',
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'DevOps', 'CI/CD',
    'UiPath', 'RPA', 'Automation', 'C++', 'Go', 'Cybersecurity', 'REST API'
  ];

  return COMMON_SKILLS.filter(skill => {
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    return regex.test(text);
  }).slice(0, 6);
}

/**
 * Normalizes a raw Adzuna job item into our standard schema.
 * NEVER creates fake fallback jobs, fake companies, or fake salaries.
 */
export function normalizeAdzunaJob(raw = {}) {
  if (!raw || !raw.id) return null;

  const id = String(raw.id);
  const title = stripHtml(raw.title) || 'Job Position';
  const company = stripHtml(raw.company?.display_name) || 'Hiring Company';
  const rawLocation = stripHtml(raw.location?.display_name) || (Array.isArray(raw.location?.area) ? raw.location.area.slice(1).join(', ') : 'India');
  const normalizedCity = normalizeLocation(rawLocation);

  const description = stripHtml(raw.description) || 'Please visit the original job posting for full requirements and description.';
  const combinedText = `${title} ${description}`;

  const salaryData = normalizeSalary(raw.salary_min, raw.salary_max);
  const workMode = classifyWorkMode(title, description, rawLocation);
  const jobType = classifyJobType(raw.contract_time, raw.contract_type, title, description);
  const experienceCategory = classifyExperience(title, description);

  // Experience display
  let experienceDisplay = 'Not specified';
  if (experienceCategory === 'Freshers / 0–1') experienceDisplay = '0–1 years';
  else if (experienceCategory === '1–3 years') experienceDisplay = '1–3 years';
  else if (experienceCategory === '3–5 years') experienceDisplay = '3–5 years';
  else if (experienceCategory === '5+ years') experienceDisplay = '5+ years';

  // Job Type display
  const jobTypeDisplay = jobType !== 'Unknown' ? jobType : 'Full-time';

  // Work Mode display
  const workModeDisplay = workMode !== 'Unknown' ? workMode : 'On-site';

  // Real Adzuna redirect URL
  const sourceUrl = raw.redirect_url || '';
  const created = raw.created || new Date().toISOString();
  const postedDate = getRelativeDate(raw.created);

  const skills = extractSkills(combinedText);

  // Logo via clean initials avatar
  const initials = company
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('') || 'CO';
  const companyLogo = `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=0284c7&color=ffffff&bold=true&size=128`;

  return {
    id: `adzuna_${id}`,
    rawId: id,
    title,
    company,
    companyLogo,
    location: rawLocation,
    city: normalizedCity,
    salary: salaryData.display,
    salaryMin: salaryData.minNumeric,
    salaryMax: salaryData.maxNumeric,
    minLpa: salaryData.minLpa,
    maxLpa: salaryData.maxLpa,
    avgLpa: salaryData.avgLpa,
    jobType: jobTypeDisplay,
    jobTypeRaw: jobType,
    workMode: workModeDisplay,
    workModeRaw: workMode,
    experience: experienceDisplay,
    experienceRaw: experienceCategory,
    description,
    skills,
    source: 'Adzuna',
    sourceUrl,
    originalUrl: sourceUrl,
    created,
    postedDate
  };
}
