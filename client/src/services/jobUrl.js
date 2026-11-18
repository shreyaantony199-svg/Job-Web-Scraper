export function isValidJobUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;

  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getJobUrl(job) {
  if (job?.source?.toLowerCase() === 'adzuna') {
    const adzunaId = String(job.id || '').replace(/^adzuna_/, '');
    if (/^\d+$/.test(adzunaId)) {
      return `https://www.adzuna.in/details/${adzunaId}`;
    }
  }

  return job?.originalUrl || job?.sourceUrl || '';
}