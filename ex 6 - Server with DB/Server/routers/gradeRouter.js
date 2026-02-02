const express = require('express');
const gradeService = require('../services/gradeService');

const router = express.Router();

// Get All
router.get('/', async (req, res) => {
  try {
    const grade = await gradeService.getAllGrades()
    res.send(grade);
  } catch (error) {
    res.status(500).send(error);
  }
});

router.get('/:profession', async (req, res) => {
    const profession =req.params.profession
    const grade = await gradeService.getGradeByProfession(profession)
    return res.json(grade);
});

module.exports = router;