const capitalize = require("./capitalize.js");

describe("capitalize", () => {
    test("capitalize first letter", () => {
        expect(capitalize("hello")).toBe("Hello");
    });
    test("return same string if first letter is already uppercase", () => {
        expect(capitalize("Hello")).toBe("Hello");
    });
    test("do not change the other letters", () => {
        expect(capitalize("hELlo")).toBe("HELlo");
    });
    test("return same string if string is empty", () => {
        expect(capitalize("")).toBe("");
    });
});

describe("capitalize - trimming behavior", () => {
  test("trims whitespace before capitalization", () => {
    expect(capitalize("  hello")).toBe("Hello");
    expect(capitalize("hello   ")).toBe("Hello");
    expect(capitalize("   hello   ")).toBe("Hello");
  });

  test("returns empty string if input is only whitespace", () => {
    expect(capitalize(" ")).toBe("");
    expect(capitalize("     ")).toBe("");
    expect(capitalize("\n\t")).toBe("");
  });

  test("capitalizes first letter after trimming", () => {
    expect(capitalize("  world")).toBe("World");
    expect(capitalize("\t\nhello")).toBe("Hello");
  });
});

describe("capitalize – invalid inputs", () => {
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
  ])("throws an error when given %p", (value) => {
    expect(() => capitalize(value)).toThrow("Input must be a string");
  });
});