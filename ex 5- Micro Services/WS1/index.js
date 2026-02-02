const express = require("express");

const app = express();


const productsRouter = require("./routers/productsController")

app.use("/products",productsRouter)
//כל בקשה שתגיע לסלאש פרודאקטס, נשלח אותה לראוטר המתאים

//app.listen(8003, () => {
   // console.log("Server listening on port 8003")
//})
app.listen(8004);