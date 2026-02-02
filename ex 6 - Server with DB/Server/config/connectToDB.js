const mongoose = require('mongoose');

const connectDB = () => {
  mongoose
    .connect('mongodb://localhost:27017/StudentsDB')
    .then(() => console.log('Connected to studentsDB'))
    .catch(e => console.log(e.message));
};

module.exports = connectDB;