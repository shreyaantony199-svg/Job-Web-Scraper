/**
 * Removes duplicate jobs across multiple sources based on title, company, and location
 *
 * @param {Array} jobs - Array of normalized job objects
 * @returns {Array} - Deduplicated array of job objects
 */
export function deduplicateJobs(jobs = []) {
  if (!Array.isArray(jobs)) return [];

  const seen = new Set();
  const uniqueJobs = [];

  for (const job of jobs) {
    if (!job || !job.title) continue;

    // Create a normalized fingerprint for the job
    const cleanTitle = job.title.toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanCompany = (job.company || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanLocation = (job.location || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 15);

    const fingerprint = `${cleanTitle}_${cleanCompany}_${cleanLocation}`;

    if (!seen.has(fingerprint)) {
      seen.add(fingerprint);
      uniqueJobs.push(job);
    }
  }

  return uniqueJobs;
}

