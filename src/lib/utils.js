// Utility helpers
// One responsibility per function

/**
 * Returns a new array with elements shuffled using Fisher-Yates.
 * Does not mutate the input array.
 * @template T
 * @param {readonly T[]} arr
 * @returns {T[]}
 */
export function shuffleArray(arr) {
  const a = Array.from(arr || []);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
