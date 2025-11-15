function caesarCipher(str, shift) {
  if (typeof str !== "string") {
    throw new Error("First argument must be a string");
  }
  if (typeof shift !== "number" || !Number.isInteger(shift)) {
    throw new Error("Shift factor must be an integer");
  }

  let result = "";

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const code = str.charCodeAt(i); // get the ASCII/Unicode code

    // Check for uppercase letters A-Z (65-90)
    if (code >= 65 && code <= 90) {
      // Shift and wrap around using modulo 26
      const shifted = ((code - 65 + shift) % 26 + 26) % 26 + 65;
      result += String.fromCharCode(shifted);

    // Check for lowercase letters a-z (97-122)
    } else if (code >= 97 && code <= 122) {
      const shifted = ((code - 97 + shift) % 26 + 26) % 26 + 97;
      result += String.fromCharCode(shifted);

    // Non-alphabetic characters remain unchanged
    } else {
      result += char;
    }
  }

  return result;
}

module.exports = caesarCipher;

