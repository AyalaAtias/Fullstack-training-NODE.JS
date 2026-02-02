const axios = require('axios');
const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

const getAUsername = async(username) => {
  const response  = await axios.get(USERS_URL);
  const users = response.data;

    const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());

          console.log(`Full name for "${username}": ${user.name}`);

};


