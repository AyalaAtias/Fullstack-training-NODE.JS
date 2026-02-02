const gradeRepo = require('../repositories/gradeRepository')

const getAllGrades = async () => {
    const grades = await gradeRepo.getAllGrades()
    return grades
}

const getGradeByProfession = async (profession) => {
    const grades = await gradeRepo.getGradeByProfession(profession)
    return grades
}


module.exports = {
    getAllGrades,
    getGradeByProfession
}