const express = require('express');
const personsService = require('../services/personsService');

const router = express.Router();

// Get All
router.get('/', async (req, res) => {
  try {
    const persons = await personsService.getAllPersons()
    res.send(persons);
  } catch (error) {
    res.status(500).send(error);
  }
});


module.exports = router;