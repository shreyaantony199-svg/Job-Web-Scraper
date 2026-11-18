/**
 * Location matching and normalization utility for Job Web Scraper.
 * Primary supported locations are ONLY:
 * - Chennai
 * - Bangalore
 * - Hyderabad
 * - Mumbai
 * - Delhi
 */

export const SUPPORTED_LOCATIONS = [
  'Chennai',
  'Bangalore',
  'Hyderabad',
  'Mumbai',
  'Delhi'
];

export const LOCATION_SYNONYMS = {
  Bangalore: ['bangalore', 'bengaluru', 'blr', 'electronic city', 'whitefield', 'bellandur', 'marathahalli', 'koramangala', 'indiranagar'],
  Mumbai: ['mumbai', 'bombay', 'navi mumbai', 'thane', 'powai', 'andheri', 'bandra', 'mumbai metropolitan', 'mumbai city', 'maharashtra'],
  Chennai: ['chennai', 'madras', 'omr', 'sholinganallur', 'guindy', 'tambaram', 'velachery', 'tamil nadu'],
  Hyderabad: ['hyderabad', 'secunderabad', 'hitech city', 'gachibowli', 'madhapur', 'kondapur', 'telangana'],
  Delhi: ['delhi', 'new delhi', 'delhi ncr', 'ncr', 'noida', 'greater noida', 'gurgaon', 'gurugram', 'faridabad', 'ghaziabad']
};

/**
 * Normalizes any Indian city or location string into one of the 5 supported canonical locations.
 * Example:
 * normalizeLocation("Bengaluru, Karnataka") => "Bangalore"
 * normalizeLocation("Mumbai, Maharashtra") => "Mumbai"
 * normalizeLocation("New Delhi") => "Delhi"
 */
export function normalizeLocation(rawLocation = '') {
  if (!rawLocation || typeof rawLocation !== 'string') return '';
  const text = rawLocation.trim().toLowerCase();

  // Check Bangalore first
  if (LOCATION_SYNONYMS.Bangalore.some(syn => text.includes(syn))) {
    return 'Bangalore';
  }
  // Check Mumbai
  if (LOCATION_SYNONYMS.Mumbai.some(syn => text.includes(syn))) {
    return 'Mumbai';
  }
  // Check Chennai
  if (LOCATION_SYNONYMS.Chennai.some(syn => text.includes(syn))) {
    return 'Chennai';
  }
  // Check Hyderabad
  if (LOCATION_SYNONYMS.Hyderabad.some(syn => text.includes(syn))) {
    return 'Hyderabad';
  }
  // Check Delhi
  if (LOCATION_SYNONYMS.Delhi.some(syn => text.includes(syn))) {
    return 'Delhi';
  }

  return rawLocation.trim();
}

/**
 * Checks if a job's location strictly matches the searched/filtered location.
 * Avoids false cross-city results.
 *
 * @param {string} jobLocation
 * @param {string} targetLocation
 * @returns {boolean}
 */
export function matchesLocation(jobLocation = '', targetLocation = '') {
  if (!targetLocation || !targetLocation.trim()) {
    return true; // No location filter applied
  }

  const cleanTarget = targetLocation.trim().toLowerCase();
  const cleanJobLoc = (jobLocation || '').trim().toLowerCase();

  // Handle remote
  if (cleanTarget === 'remote') {
    return cleanJobLoc.includes('remote') || cleanJobLoc.includes('wfh') || cleanJobLoc.includes('work from home');
  }

  const canonicalTarget = normalizeLocation(targetLocation);

  // If target is one of our 5 canonical cities
  if (SUPPORTED_LOCATIONS.includes(canonicalTarget)) {
    const targetSynonyms = LOCATION_SYNONYMS[canonicalTarget];
    const matchesTarget = targetSynonyms.some(syn => cleanJobLoc.includes(syn));

    if (!matchesTarget) {
      return false;
    }

    // Strict exclusion check: ensure job doesn't belong to another conflicting major metro
    for (const otherCity of SUPPORTED_LOCATIONS) {
      if (otherCity === canonicalTarget) continue;
      // Allow Delhi / Gurgaon / Noida overlap within Delhi bucket, but not across other metros
      const otherSynonyms = LOCATION_SYNONYMS[otherCity].filter(s => s !== 'maharashtra' && s !== 'tamil nadu' && s !== 'telangana');
      const containsOther = otherSynonyms.some(s => cleanJobLoc.includes(s));
      if (containsOther && !targetSynonyms.slice(0, 3).some(s => cleanJobLoc.includes(s))) {
        return false;
      }
    }

    return true;
  }

  // Fallback direct substring comparison for any other location queries
  return cleanJobLoc.includes(cleanTarget);
}
