const calculator = require("./calculator");

describe("Calculator", () => {

  // --- ADDITION ---
  describe("add", () => {
    test("adds two positive numbers", () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test("adds positive and negative numbers", () => {
      expect(calculator.add(-2, 5)).toBe(3);
    });

    test("throws error if inputs are not numbers", () => {
      expect(() => calculator.add("2", 3)).toThrow("Inputs must be numbers");
      expect(() => calculator.add(2, null)).toThrow("Inputs must be numbers");
    });
  });

  // --- SUBTRACTION ---
  describe("subtract", () => {
    test("subtracts two numbers", () => {
      expect(calculator.subtract(5, 3)).toBe(2);
      expect(calculator.subtract(3, 5)).toBe(-2);
    });

    test("throws error if inputs are not numbers", () => {
      expect(() => calculator.subtract([], 3)).toThrow("Inputs must be numbers");
      expect(() => calculator.subtract(3, {})).toThrow("Inputs must be numbers");
    });
  });

  // --- MULTIPLICATION ---
  describe("multiply", () => {
    test("multiplies two numbers", () => {
      expect(calculator.multiply(4, 3)).toBe(12);
      expect(calculator.multiply(-2, 3)).toBe(-6);
    });

    test("throws error if inputs are not numbers", () => {
      expect(() => calculator.multiply(null, 3)).toThrow("Inputs must be numbers");
      expect(() => calculator.multiply(3, "x")).toThrow("Inputs must be numbers");
    });
  });

  // --- DIVISION ---
  describe("divide", () => {
    test("divides two numbers", () => {
      expect(calculator.divide(10, 2)).toBe(5);
      expect(calculator.divide(-9, 3)).toBe(-3);
    });

    test("throws error if dividing by zero", () => {
      expect(() => calculator.divide(10, 0)).toThrow("Cannot divide by zero");
    });

    test("throws error if inputs are not numbers", () => {
      expect(() => calculator.divide("10", 2)).toThrow("Inputs must be numbers");
      expect(() => calculator.divide(10, undefined)).toThrow("Inputs must be numbers");
    });
  });

});
