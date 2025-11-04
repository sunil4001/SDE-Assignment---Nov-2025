/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // checking Validate input
  if (!Array.isArray(ranges)) {
    console.error("Invalid input: ranges should be an array of [start, end] pairs");
    return [];
  }

  //empty 
  if (ranges.length === 0) {
    return [];
  }

  //Sorting ranges by start time
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);

  //Merge overlapping or close ranges
  const answer = [];
  let current = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const next = sorted[i];

    // If next range starts before or at (current end + threshold), merge them
    if (next[0] <= current[1] + threshold) {
      current[1] = Math.max(current[1], next[1]);
    } else {
      answer.push(current);
      current = next;
    }
  }

  answer.push(current);

  return answer;
};

module.exports = {
  mergeTimeRanges
};


