const axios = require('axios');

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

const getAllPersons = (filters) => {
  return axios.get(USERS_URL, { params: filters });
};

module.exports = {
  getAllPersons
};