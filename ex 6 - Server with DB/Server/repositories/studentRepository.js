const studentModel = require('../models/studentModel');

const getAllStudents = async () => {
  return await studentModel.find({})
};

const getStudentById = async (id) => {
    return await studentModel.findById(id)
};

module.exports = {
    getAllStudents,
    getStudentById
}