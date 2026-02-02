const mongoose = require ('mongoose')

const gradeSchema = new mongoose.Schema(
  {
    StudentID: String,
    Profession: String,
    Score: Number,
  },
  {
    versionKey: false,
  }
)

const Grade = mongoose.model('grade', gradeSchema);

module.exports = Grade;