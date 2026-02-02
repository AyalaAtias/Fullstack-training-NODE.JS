const gradeModel = require('../models/gradesModel');

const getAllGrades = async () => {
  return await gradeModel.find({});
};

// const getGradeById = async (id) => {
//     return await gradeModel.findById(id)
// };

const getGradeByProfession = async (profession) => {
    return await gradeModel.find({Profession : profession})
};

module.exports = {
    getAllGrades,
    //getGradeById,
    getGradeByProfession
}