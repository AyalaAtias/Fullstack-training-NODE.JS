const express = require('express');
const carsService = require('../services/carsService');
const router = express.Router();

// Entry Point: http://localhost:3000/cars

router.get('/',(req, res)=>{
    const car = carsService.getALLCars()
    res.send(car)
})


router.get('/:id',(req, res)=>{
    const {id}=req.params
    const car = carsService.getCarById(id)
    res.send(car)
})

router.post('/', (req, res) => {//add
  const carObj = req.body;
  const result = carsService.addCar(carObj)
  res.send(result);
});

router.put('/:id', (req, res) => {//update
  const { id } = req.params;
  const data = req.body;
  const result = carsService.updateCar(id,data)
  res.send(result);
});

router.delete('/:id', (req, res) => {
    const {id}=req.params
    const result = carsService.deleteCar(id)
    res.send(result)
});

module.exports = router;

