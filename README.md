# JavaScript Testing with Jest

A collection of JavaScript utility functions with comprehensive Jest test suites. This project demonstrates best practices for unit testing JavaScript applications using the Jest testing framework.

## 📁 Project Structure

```
jest/
├── capitalize/
│   ├── capitalize.js
│   └── capitalize.test.js
├── reverse/
│   ├── reverseString.js
│   └── reverseString.test.js
├── calculator/
│   ├── calculator.js
│   └── calculator.test.js
├── ceaser-cipher/
│   ├── ceaserCipher.js
│   └── ceaserCipher.test.js
├── package.json
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download the project**
   ```bash
   # If cloning from a repository
   git clone https://github.com/EmreKaplan67/jest-testing-odin.git
   cd jest
   ```

2. **Initialize npm and install dependencies**
   ```bash
   # If package.json doesn't exist, create it first
   npm init -y
   
   # Install Jest as a dev dependency
   npm install --save-dev jest
   ```

3. **Verify installation**
   ```bash
   npx jest --version
   ```

## 🧪 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run watch
```

### Run specific test files
```bash
npx jest capitalize
npx jest reverseString
npx jest calculator
npx jest ceaser-cipher
```

### Run tests with coverage
```bash
npx jest --coverage
```

## 📚 Project Modules

### 1. Capitalize (`capitalize/`)
- **Function**: `capitalize(string)`
- **Purpose**: Capitalizes the first letter of a string
- **Features**:
  - Handles empty strings
  - Validates input type
  - Trims whitespace before processing

### 2. Reverse String (`reverse/`)
- **Function**: `reverseString(string)`
- **Purpose**: Reverses a string with full Unicode/emoji support
- **Features**:
  - Trims whitespace before reversing
  - Supports Unicode grapheme clusters (emoji, complex characters)
  - Handles empty strings
  - Comprehensive input validation

### 3. Calculator (`calculator/`)
- **Object**: `calculator`
- **Methods**: `add()`, `subtract()`, `multiply()`, `divide()`
- **Features**:
  - Basic arithmetic operations
  - Type validation for all inputs
  - Division by zero protection
  - Supports positive and negative numbers

### 4. Caesar Cipher (`ceaser-cipher/`)
- **Function**: `caesarCipher(string, shift)`
- **Purpose**: Implements Caesar cipher encryption/decryption
- **Features**:
  - Supports positive and negative shifts
  - Preserves case (uppercase/lowercase)
  - Leaves non-alphabetic characters unchanged
  - Handles wrap-around (Z → A, z → a)
  - Input validation

## 🛠️ Development Scripts

The `package.json` includes the following scripts:

```json
{
  "scripts": {
    "test": "jest",
    "watch": "jest --watchAll"
  }
}
```

- `npm test` - Runs all tests once
- `npm run watch` - Runs tests in watch mode for continuous testing

## 📊 Test Coverage

This project includes comprehensive test suites covering:

- ✅ **Happy path scenarios** - Normal usage with valid inputs
- ✅ **Edge cases** - Empty strings, single characters, boundaries
- ✅ **Error handling** - Invalid inputs, type checking
- ✅ **Unicode support** - Emoji, special characters, international text
- ✅ **Mathematical edge cases** - Zero, negative numbers, division by zero

## 🧩 Testing Concepts Demonstrated

- **Test Organization** - Using `describe()` blocks for logical grouping
- **Parameterized Tests** - Using `test.each()` for data-driven testing
- **Assertion Matching** - Various Jest matchers (`toBe`, `toThrow`, etc.)
- **Setup and Teardown** - Clean test structure
- **Mock Testing** - (Can be extended for more complex scenarios)
- **Async Testing** - (Foundation for future async function tests)

## Best Practices Demonstrated

1. **Test-First Development** - Tests written alongside or before implementation
2. **Descriptive Test Names** - Clear, readable test descriptions
3. **Comprehensive Coverage** - Testing success cases, edge cases, and error cases
4. **Input Validation** - Proper type checking and error handling
5. **Modular Structure** - Each utility in its own directory with tests
6. **Semantic Versioning** - Following npm package versioning conventions

## License

ISC License - Feel free to use this code for learning and projects.

---

**Happy Testing! 🧪✨**
