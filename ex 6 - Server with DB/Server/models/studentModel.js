const mongoose = require ('mongoose')

const studentSchema = new mongoose.Schema(
  {
    Name: {type: String, required: true},
    City: String,
    Faculty: String,
  },
  {
    versionKey: false,
  }
)

const Student = mongoose.model('student', studentSchema);

module.exports = Student;