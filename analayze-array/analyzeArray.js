function analyzeArray(arr) {
  // Must be an array
  if (!Array.isArray(arr)) {
    throw new Error("Input must be an array");
  }

  // Remove holes: [1, 2, , 4] → [1, 2, 4]
  const cleaned = arr.filter((_, i) => i in arr);

  // Check every element is a valid number (no: null, bool, array, object, NaN)
  for (const value of cleaned) {
    if (typeof value !== "number" || Number.isNaN(value)) {
      throw new Error("Array must contain only valid numbers");
    }
  }

  const length = cleaned.length;

  // Empty array case
  if (length === 0) {
    return { average: null, min: null, max: null, length: 0 };
  }

  // Compute stats
  let min = cleaned[0];
  let max = cleaned[0];
  let sum = 0;

  for (let num of cleaned) {
    if (num < min) min = num;
    if (num > max) max = num;
    sum += num;
  }

  return {
    average: sum / length,
    min,
    max,
    length,
  };
}

module.exports = analyzeArray;
