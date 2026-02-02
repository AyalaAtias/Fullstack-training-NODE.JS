const { getLength } = require("./strUtils");
// פונקציה שמחזירה את האורך הכולל של כל המחרוזות במערך
const getArrLength = arr => 
  arr.map(str => getLength(str))
     .reduce((sum, len) => sum + len, 0);

module.exports = { getArrLength };
