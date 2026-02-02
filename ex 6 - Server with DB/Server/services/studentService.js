const studentRepo = require('../repositories/studentRepository')
const gradeRepo = require ('../repositories/gradeRepository')

const getAllStudents = async () => {
    const students = await studentRepo.getAllStudents()
    return students
}

const getStudentById = async (id) => {
    const student = await studentRepo.getStudentById(id)
    return student
}

const getStudentsFaculties = async () => {
    const allStudents = await getAllStudents()
    const faculties = allStudents.map(student => student.Faculty)
    return faculties
}

const getStudentsAndGrades = async () => {
    const students = await studentRepo.getAllStudents()
    const grades = await gradeRepo.getAllGrades()

    const allStudentsAndGrades = students.map(student => {

        const studentGrades = grades.filter(grade => grade.StudentID == student._id)
        const finalStudentGrades = studentGrades.map(g => {
            return {
                "Profession" : g.Profession,
                "Score" : g.Score
            }
        })

        return {...(student._doc || student.toObject()), grades: finalStudentGrades }
    })

    return allStudentsAndGrades

}


module.exports = {
    getAllStudents,
    getStudentById,
    getStudentsFaculties,
    getStudentsAndGrades
}