const analyzeArray = require("./analyzeArray");

describe("analyzeArray", () => {
  test("returns an object with the correct properties", () => {
    const result = analyzeArray([1, 2, 3, 4, 5]);
    expect(result).toHaveProperty("average");
    expect(result).toHaveProperty("min");
    expect(result).toHaveProperty("max");
    expect(result).toHaveProperty("length");
  });

  test("correctly analyzes a normal array of numbers", () => {
    expect(analyzeArray([1, 2, 3, 4, 5])).toEqual({
      average: 3,
      min: 1,
      max: 5,
      length: 5,
    });
  });

  test("works with negative numbers", () => {
    expect(analyzeArray([-5, 0, 10])).toEqual({
      average: 5 / 3,
      min: -5,
      max: 10,
      length: 3,
    });
  });

  test("removes holes in the array", () => {
    expect(analyzeArray([1, 2, , 4])).toEqual({
      average: (1 + 2 + 4) / 3,
      min: 1,
      max: 4,
      length: 3,
    });
  });

  test("returns correct result for empty array", () => {
    expect(analyzeArray([])).toEqual({
      average: null,
      min: null,
      max: null,
      length: 0,
    });
  });

  test("throws if input is not an array", () => {
    expect(() => analyzeArray("hello")).toThrow("Input must be an array");
    expect(() => analyzeArray(123)).toThrow("Input must be an array");
    expect(() => analyzeArray({})).toThrow("Input must be an array");
  });

  test("throws if array contains undefined", () => {
    expect(() => analyzeArray([1, undefined, 3])).toThrow(
      "Array must contain only valid numbers"
    );
  });

  test("throws if array contains null", () => {
    expect(() => analyzeArray([1, null, 3])).toThrow(
      "Array must contain only valid numbers"
    );
  });

  test("throws if array contains boolean", () => {
    expect(() => analyzeArray([1, true, 3])).toThrow(
      "Array must contain only valid numbers"
    );
  });

  test("throws if array contains object", () => {
    expect(() => analyzeArray([1, {}, 3])).toThrow(
      "Array must contain only valid numbers"
    );
  });

  test("throws if array contains nested array", () => {
    expect(() => analyzeArray([1, [2, 3], 4])).toThrow(
      "Array must contain only valid numbers"
    );
  });

  test("throws if array contains NaN", () => {
    expect(() => analyzeArray([1, NaN, 3])).toThrow(
      "Array must contain only valid numbers"
    );
  });
});
