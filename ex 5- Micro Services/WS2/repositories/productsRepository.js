const axios = require("axios")
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"; // מתעלם מבעיות SSL

const url = "https://fakestoreapi.com/products"

const getProducts = () => {
    return axios.get(url)
}

module.exports = {getProducts}