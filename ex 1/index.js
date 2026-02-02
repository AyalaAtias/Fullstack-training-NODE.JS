// ייבוא הפונקציה מהמודול arrUtils
const { getArrLength } = require("./arrUtils");

// יצירת מערך של מחרוזות
const words = ["שלום", "עולם", "JavaScript"];

// חישוב האורך הכולל
const totalLength = getArrLength(words);

// הצגה במסוף
console.log("האורך הכולל של כל המחרוזות:", totalLength);
