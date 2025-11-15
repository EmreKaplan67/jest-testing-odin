const reverseString = require("./reverseString");

describe("reverseString", () => {
  //
  // VALID STRING TESTS
  //
  test("reverses a normal string", () => {
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("world")).toBe("dlrow");
  });

  test("reverses a single-character string", () => {
    expect(reverseString("a")).toBe("a");
    expect(reverseString("Z")).toBe("Z");
  });

  //
  // TRIMMING BEHAVIOR
  //
  test("trims whitespace before reversing", () => {
    expect(reverseString("  hello")).toBe("olleh");
    expect(reverseString("hello   ")).toBe("olleh");
    expect(reverseString("   hello   ")).toBe("olleh");
  });

  test("returns an empty string when trimmed input is empty", () => {
    expect(reverseString(" ")).toBe("");
    expect(reverseString("     ")).toBe("");
    expect(reverseString("\n\t")).toBe("");
  });

  //
  // UNICODE / EMOJI SUPPORT
  //
  test("reverses Unicode characters correctly", () => {
    expect(reverseString("😊👍")).toBe("👍😊");
    expect(reverseString("a😊b")).toBe("b😊a");
    expect(reverseString("🤦‍♂️hello")).toBe("olleh🤦‍♂️");
  });

  //
  // EDGE CASES
  //
  test("works on already reversed strings", () => {
    expect(reverseString("olleh")).toBe("hello");
  });

  test("works on palindromes", () => {
    expect(reverseString("madam")).toBe("madam");
  });

  //
  // INVALID INPUTS
  //
  describe("invalid inputs", () => {
    test.each([
      1,
      0,
      true,
      false,
      null,
      undefined,
      {},
      [],
      () => {},
      Symbol("x"),
      Promise.resolve(),
    ])("throws when given %p", (value) => {
      expect(() => reverseString(value)).toThrow("Input must be a string");
    });
  });
});
