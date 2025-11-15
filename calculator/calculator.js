const checkTypes = (x, y) => {
    if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("Inputs must be numbers");
    }
}

const calculator = {
    add: function (x, y) {
        checkTypes(x, y);
        return x + y;
    },
    subtract: function (x, y) {
        checkTypes(x, y);
        return x - y;
    },
    multiply: function (x, y) {
        checkTypes(x, y);
        return x * y;
    },
    divide: function (x, y) {
        checkTypes(x, y);
        if (y === 0) {
            throw new Error("Cannot divide by zero");
        }
        return x / y;
    }
}


module.exports = calculator;