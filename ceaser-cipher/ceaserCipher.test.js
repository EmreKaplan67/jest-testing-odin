const caesarCipher = require("./ceaserCipher");

describe("caesarCipher", () => {
  // --- NORMAL SHIFTS ---
  test.each([
    ["abc", 3, "def"], // lowercase simple
    ["ABC", 3, "DEF"], // uppercase simple
    ["AbC", 2, "CdE"], // mixed case
    ["xyz", 3, "abc"], // wrap-around lowercase
    ["XYZ", 3, "ABC"], // wrap-around uppercase
    ["Hello, World!", 5, "Mjqqt, Btwqi!"], // mixed with punctuation
  ])("shifts '%s' by %p -> '%s'", (input, shift, expected) => {
    expect(caesarCipher(input, shift)).toBe(expected);
  });

  // --- NEGATIVE SHIFTS ---
  test.each([
    ["abc", -1, "zab"],
    ["ABC", -2, "YZA"],
    ["Hello, World!", -5, "Czggj, Rjmgy!"],
  ])("shifts '%s' by %p -> '%s'", (input, shift, expected) => {
    expect(caesarCipher(input, shift)).toBe(expected);
  });

  // --- ZERO SHIFT ---
  test("zero shift returns original string", () => {
    expect(caesarCipher("Hello, World!", 0)).toBe("Hello, World!");
  });

  // --- NON-ALPHABET CHARACTERS ---
  test.each([
    ["123", 5, "123"], // numbers unchanged
    ["!@#", 3, "!@#"], // punctuation unchanged
    ["abc 123!", 1, "bcd 123!"], // mixed
  ])("keeps non-letters unchanged for '%s'", (input, shift, expected) => {
    expect(caesarCipher(input, shift)).toBe(expected);
  });

  // --- INVALID INPUTS ---
  test.each([
    [123, 1],
    [null, 2],
    [undefined, 3],
    ["abc", "2"],
    ["abc", null],
  ])("throws error for invalid inputs %p, %p", (input, shift) => {
    expect(() => caesarCipher(input, shift)).toThrow();
  });
});
