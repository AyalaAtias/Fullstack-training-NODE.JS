const jFile = require("jsonfile")
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"; // מתעלם מבעיות SSL

const path = require("path")
const filePath = path.join(__dirname,"../data/orders.json")

const getOrders = async () => {
   return jFile.readFile(filePath)
}

module.exports = {getOrders}