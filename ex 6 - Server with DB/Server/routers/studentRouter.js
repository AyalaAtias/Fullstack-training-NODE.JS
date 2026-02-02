const express = require('express');
const studentsService = require('../services/studentService');

const router = express.Router();

// Get All
router.get('/', async (req, res) => {
  try {
    const students = await studentsService.getAllStudents()
    res.send(students);
  } catch (error) {
    res.status(500).send(error);
  }
});

router.get('/:id', async (req, res) => {
    //const id =req.body
    const student = await studentsService.getStudentById(req.params.id);
    return res.json(student);
});

router.get('/category/faculties', async (req, res) => {
    const faculties = await studentsService.getStudentsFaculties()
    return res.json(faculties);
});

router.get('/category/withgrades', async (req, res) => {
    const studentsAndGrades = await studentsService.getStudentsAndGrades()
    res.json(studentsAndGrades);

});

module.exports = router;