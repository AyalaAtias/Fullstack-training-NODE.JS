const Person = require('../models/personsModel');

const getAllPersons = (filters) => {
  return Person.find(filters);
};

module.exports = {getAllPersons}