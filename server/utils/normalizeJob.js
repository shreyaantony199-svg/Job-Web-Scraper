import { v4 as uuidv4 } from 'uuid';
import { isValidJobUrl } from './jobUrl.js';

/**
 * Generates a consistent fallback company logo URL with company initials or avatar
 */
function generateCompanyLogo(companyName) {
  const cleanName = (companyName || 'Company').trim();
  const initials = cleanName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials || 'JO')}&background=0284c7&color=ffffff&bold=true&size=128`;
}

/**
 * Normalizes raw job data from any source into a unified standard job structure
 */
export function normalizeJob(rawJob, defaultSource = 'Job Web Scraper') {
  if (!rawJob) return null;

  const id = rawJob.id || rawJob.job_id || `job_${uuidv4().substring(0, 8)}`;
  const title = (rawJob.title || rawJob.job_title || 'Untitled Position').trim();
  const company = (rawJob.company || rawJob.company_name || rawJob.employer_name || 'Hiring Company').trim();
  const companyLogo = rawJob.companyLogo || rawJob.employer_logo || rawJob.company_logo || generateCompanyLogo(company);

  // Normalizing location
  let location = (rawJob.location || rawJob.job_city || rawJob.job_location || 'Remote').trim();
  if (rawJob.job_state && !location.includes(rawJob.job_state)) {
    location = `${location}, ${rawJob.job_state}`;
  }
  if (rawJob.job_country && !location.includes(rawJob.job_country) && rawJob.job_country !== 'IN') {
    location = `${location}, ${rawJob.job_country}`;
  }

  // Normalizing salary
  let salary = rawJob.salary || '';
  if (rawJob.job_min_salary && rawJob.job_max_salary) {
    const currency = rawJob.job_salary_currency === 'INR' ? '₹' : (rawJob.job_salary_currency || '₹');
    salary = `${currency}${rawJob.job_min_salary.toLocaleString()} - ${currency}${rawJob.job_max_salary.toLocaleString()} / ${rawJob.job_salary_period || 'year'}`;
  }

  // Normalizing experience
  const experience = rawJob.experience || rawJob.job_experience || 'Fresher / 0-2 years';

  // Normalizing jobType: Full-time, Part-time, Internship, Contract
  let jobType = (rawJob.jobType || rawJob.job_employment_type || 'Full-time').trim();
  if (/full[- ]?time/i.test(jobType)) jobType = 'Full-time';
  else if (/part[- ]?time/i.test(jobType)) jobType = 'Part-time';
  else if (/intern/i.test(jobType)) jobType = 'Internship';
  else if (/contract/i.test(jobType)) jobType = 'Contract';

  // Normalizing workMode: On-site, Hybrid, Remote
  let workMode = rawJob.workMode || 'On-site';
  if (rawJob.job_is_remote || /remote/i.test(location) || /remote/i.test(title) || /remote/i.test(jobType)) {
    workMode = 'Remote';
  } else if (/hybrid/i.test(workMode) || /hybrid/i.test(rawJob.description || '')) {
    workMode = 'Hybrid';
  }

  // Normalizing description & lists
  const description = (rawJob.description || rawJob.job_description || 'Detailed job information will be provided during interview.').trim();
  
  let responsibilities = Array.isArray(rawJob.responsibilities) ? rawJob.responsibilities : [];
  if (responsibilities.length === 0 && rawJob.job_highlights?.Responsibilities) {
    responsibilities = rawJob.job_highlights.Responsibilities;
  }
  if (responsibilities.length === 0) {
    responsibilities = [
      'Collaborate with cross-functional product and engineering teams.',
      'Design, develop, test, and deploy robust and scalable solutions.',
      'Maintain code quality, documentation, and continuous development practices.',
      'Troubleshoot, debug, and optimize performance across services.'
    ];
  }

  let requirements = Array.isArray(rawJob.requirements) ? rawJob.requirements : [];
  if (requirements.length === 0 && rawJob.job_highlights?.Qualifications) {
    requirements = rawJob.job_highlights.Qualifications;
  }
  if (requirements.length === 0) {
    requirements = [
      'Relevant degree in Computer Science, Engineering, or equivalent practical experience.',
      'Strong problem-solving and analytical thinking abilities.',
      'Familiarity with modern software development life cycle (SDLC).',
      'Good communication and interpersonal skills.'
    ];
  }

  // Extract or normalize skills
  let skills = [];
  if (Array.isArray(rawJob.skills) && rawJob.skills.length > 0) {
    skills = rawJob.skills;
  } else if (typeof rawJob.skills === 'string') {
    skills = rawJob.skills.split(',').map(s => s.trim()).filter(Boolean);
  } else {
    // Intelligent skill extraction from title & description
    const commonTechSkills = [
      'Python', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NLP',
      'Computer Vision', 'Generative AI', 'LLM', 'LangChain', 'OpenAI', 'SQL',
      'Java', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express',
      'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Data Analysis',
      'Power BI', 'Tableau', 'Pandas', 'NumPy', 'UiPath', 'RPA', 'Automation Anywhere',
      'Git', 'REST API', 'GraphQL', 'MongoDB', 'PostgreSQL', 'C++', 'C#'
    ];
    const textToScan = `${title} ${description}`;
    skills = commonTechSkills.filter(skill => {
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      return regex.test(textToScan);
    });
    if (skills.length === 0) {
      skills = ['Problem Solving', 'Engineering', 'Collaboration'];
    }
  }

  const source = rawJob.source || defaultSource;
  
  // Preserve the URL supplied by the source. Never turn a missing or invalid
  // application URL into a guessed source homepage or search URL.
  const sourceUrl = [rawJob.sourceUrl, rawJob.job_apply_link, rawJob.url]
    .find(isValidJobUrl)?.trim() || '';
  const originalUrl = sourceUrl;

  const companyUrl = rawJob.companyUrl || `https://www.google.com/search?q=${encodeURIComponent(company + ' careers ' + location)}`;
  const postedDate = rawJob.postedDate || rawJob.job_posted_at_datetime_utc || 'Recently posted';

  return {
    id: String(id),
    title,
    company,
    companyLogo,
    location,
    salary,
    experience,
    jobType,
    workMode,
    description,
    responsibilities,
    requirements,
    skills: skills.slice(0, 8),
    source,
    sourceUrl,
    originalUrl,
    companyUrl,
    postedDate,
  };
}

