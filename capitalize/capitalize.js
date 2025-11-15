const capitalize = (str) => {
    if (typeof str !== "string") {
        throw new Error("Input must be a string");
    }
    const trimmedStr = str.trim();
    if (trimmedStr.length === 0) {
        return "";
    }
    return trimmedStr.charAt(0).toUpperCase() + trimmedStr.slice(1);
}
module.exports = capitalize;