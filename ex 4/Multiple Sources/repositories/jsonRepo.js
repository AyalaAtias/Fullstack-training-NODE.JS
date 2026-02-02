const jf = require('jsonfile');

const File = 'data/persons.json';//נתיב מהתיקיה הראשית

const getAllPersons = () => {
  return jf.readFile(File);
};


module.exports = {getAllPersons}