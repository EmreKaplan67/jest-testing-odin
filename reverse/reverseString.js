// Function that takes a string and returns the reversed version of it
function reverseString(str) {
  if (typeof str !== "string") {
    throw new Error("Input must be a string");
  }

  const trimmed = str.trim();

  if (trimmed.length === 0) {
    return "";
  }

  // Create a Segmenter that splits the string into *grapheme clusters*.
  // A grapheme cluster is what humans think of as a single character,
  // including emoji sequences such as "🤦‍♂️" or "🏳️‍🌈".
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

  // Use the segmenter to iterate over grapheme clusters.
  // segmenter.segment(trimmed) returns an iterator of objects like:
  // { segment: "🤦‍♂️", index: 0 }
  //
  // Spreading with [...] converts the iterator into an array.
  // Then map(seg => seg.segment) extracts only the grapheme substring.
  //
  // Example:
  // trimmed = "🤦‍♂️hello"
  //
  // [...segmenter.segment(trimmed)] becomes:
  // [
  //   { segment: "🤦‍♂️", index: 0 },
  //   { segment: "h", index: 4 },
  //   { segment: "e", index: 5 },
  //   { segment: "l", index: 6 },
  //   { segment: "l", index: 7 },
  //   { segment: "o", index: 8 }
  // ]
  //
  // After .map(seg => seg.segment):
  // ["🤦‍♂️", "h", "e", "l", "l", "o"]
  const graphemes = [...segmenter.segment(trimmed)].map((seg) => seg.segment);

  // Reverse the array of graphemes manually
  // Push elements from the end toward the start.
  const out = [];
  for (let i = graphemes.length - 1; i >= 0; i--) {
    out.push(graphemes[i]);
  }

  // Join the reversed grapheme array into a final reversed string.
  return out.join("");
}

module.exports = reverseString;
