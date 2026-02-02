/* Data Source */
const cars = [
  { id: 1, Model: 'Toyota', Year: 2003, Color:'pink' },
  { id: 2, Model: 'Mitsubishi', Year: 1968, Color:'red' },
  { id: 3, Model: 'Audi', Year: 2020, Color:'black' },
  { id: 4, Model: 'Tesla', Year: 2026, Color:'blue' },
 
];

const getALLCars = () =>{
    return cars
}

const getCarById = (id) =>{
      const car = cars.find((car) => car.id === +id);
  return car || 'Wrong ID!';

}

const addCar = (newCar) => {
  cars.push(newCar);
  return 'Created!';
};

const updateCar = (id, data) => {
  const index = cars.findIndex((car) => car.id === +id);
  if (index !== -1) {
    cars[index] = data;
    return 'Updated!';
  }
  return 'Wrong ID!';
};


const deleteCar = (id) => {
  const index = cars.findIndex((car) => car.id === +id);
  if (index !== -1) {
    cars.splice(index, 1);
    return 'Deleted!';
  }
  return 'Wrong ID!';
};

module.exports = {
getALLCars,
getCarById,
addCar,
updateCar,
deleteCar
};