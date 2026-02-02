const mongoose = require('mongoose');

const schema = new mongoose.Schema(
  {
    extenalId : String,
    city: { type: String, required: true },
    country: String,
  },
  {
    versionKey: false,
  }
);

const Person = mongoose.model('person', schema, 'persons');

module.exports = Person;