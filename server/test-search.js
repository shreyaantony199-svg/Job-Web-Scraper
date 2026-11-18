import { searchJobs } from './services/jobService.js';
import { matchesLocation } from './utils/locationMatcher.js';
import { matchesRole } from './utils/roleMatcher.js';

const ALLOWED_SOURCES = new Set(['Adzuna']);

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateResults(results, role, location) {
  return results.jobs.every((job) => (
    ALLOWED_SOURCES.has(job.source) &&
    matchesRole(job.title, job.description, role) &&
    matchesLocation(job.location, location) &&
    (!job.sourceUrl || isValidHttpUrl(job.sourceUrl))
  ));
}

async function runTests() {
  console.log('====================================================');
  console.log('🧪 RUNNING MANDATORY JOB SEARCH & FILTERING TESTS');
  console.log('====================================================');

  // Test 1: AI Engineer in Mumbai
  console.log('\n--- Test 1: Role: "AI Engineer", Location: "Mumbai" ---');
  const res1 = await searchJobs({ role: 'AI Engineer', location: 'Mumbai' });
  console.log(`Found: ${res1.total} jobs`);
  res1.jobs.forEach(j => console.log(`  • [${j.source}] ${j.title} @ ${j.company} (${j.location})`));
  const test1Pass = validateResults(res1, 'AI Engineer', 'Mumbai');
  console.log(`Test 1 Passed: ${test1Pass}`);

  // Test 2: AI Engineer in Chennai
  console.log('\n--- Test 2: Role: "AI Engineer", Location: "Chennai" ---');
  const res2 = await searchJobs({ role: 'AI Engineer', location: 'Chennai' });
  console.log(`Found: ${res2.total} jobs`);
  res2.jobs.forEach(j => console.log(`  • [${j.source}] ${j.title} @ ${j.company} (${j.location})`));
  const test2Pass = validateResults(res2, 'AI Engineer', 'Chennai');
  console.log(`Test 2 Passed: ${test2Pass}`);

  // Test 3: Python Developer in Bangalore
  console.log('\n--- Test 3: Role: "Python Developer", Location: "Bangalore" ---');
  const res3 = await searchJobs({ role: 'Python Developer', location: 'Bangalore' });
  console.log(`Found: ${res3.total} jobs`);
  res3.jobs.forEach(j => console.log(`  • [${j.source}] ${j.title} @ ${j.company} (${j.location})`));
  const test3Pass = validateResults(res3, 'Python Developer', 'Bangalore');
  console.log(`Test 3 Passed: ${test3Pass}`);

  // Test 4: Data Analyst in Hyderabad
  console.log('\n--- Test 4: Role: "Data Analyst", Location: "Hyderabad" ---');
  const res4 = await searchJobs({ role: 'Data Analyst', location: 'Hyderabad' });
  console.log(`Found: ${res4.total} jobs`);
  res4.jobs.forEach(j => console.log(`  • [${j.source}] ${j.title} @ ${j.company} (${j.location})`));
  const test4Pass = validateResults(res4, 'Data Analyst', 'Hyderabad');
  console.log(`Test 4 Passed: ${test4Pass}`);

  // Test 5: UiPath Developer in Mumbai
  console.log('\n--- Test 5: Role: "UiPath Developer", Location: "Mumbai" ---');
  const res5 = await searchJobs({ role: 'UiPath Developer', location: 'Mumbai' });
  console.log(`Found: ${res5.total} jobs`);
  res5.jobs.forEach(j => console.log(`  • [${j.source}] ${j.title} @ ${j.company} (${j.location})`));
  const test5Pass = validateResults(res5, 'UiPath Developer', 'Mumbai');
  console.log(`Test 5 Passed: ${test5Pass}`);

  // Test 6: Sequence test (Mumbai -> Chennai -> Bangalore)
  console.log('\n--- Test 6: Sequential Search Replacement Test ---');
  const seqMumbai = await searchJobs({ role: 'AI Engineer', location: 'Mumbai' });
  const seqChennai = await searchJobs({ role: 'AI Engineer', location: 'Chennai' });
  const seqBangalore = await searchJobs({ role: 'AI Engineer', location: 'Bangalore' });

  const mumbaiHasNoChennai = seqMumbai.jobs.every(j => !j.location.toLowerCase().includes('chennai'));
  const chennaiHasNoMumbai = seqChennai.jobs.every(j => !j.location.toLowerCase().includes('mumbai'));
  const bangaloreHasNoChennai = seqBangalore.jobs.every(j => !j.location.toLowerCase().includes('chennai'));

  console.log(`Mumbai results contain 0 Chennai jobs: ${mumbaiHasNoChennai}`);
  console.log(`Chennai results contain 0 Mumbai jobs: ${chennaiHasNoMumbai}`);
  console.log(`Bangalore results contain 0 Chennai jobs: ${bangaloreHasNoChennai}`);

  const allReturnedJobsUseAllowedSources = [res1, res2, res3, res4, res5]
    .flatMap((result) => result.jobs)
    .every((job) => ALLOWED_SOURCES.has(job.source));
  const allPassed = test1Pass && test2Pass && test3Pass && test4Pass && test5Pass &&
    mumbaiHasNoChennai && chennaiHasNoMumbai && bangaloreHasNoChennai &&
    allReturnedJobsUseAllowedSources;

  console.log('\n====================================================');
  console.log(`🎯 OVERALL TEST RESULT: ${allPassed ? 'ALL TESTS PASSED ✅' : 'SOME TESTS FAILED ❌'}`);
  console.log('====================================================');

  process.exit(allPassed ? 0 : 1);
}

runTests().catch(err => {
  console.error('Test execution error:', err);
  process.exit(1);
});

