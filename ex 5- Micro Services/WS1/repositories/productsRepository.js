const axios = require("axios")
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"; // מתעלם מבעיות SSL

const url = "http://localhost:8002/products"

const getProds = async () => {
   return axios.get(url)
}

module.exports = {getProds}