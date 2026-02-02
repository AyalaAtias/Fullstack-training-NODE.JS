const  express = require('express');
const app = express(); // יצירת שרת
const port = 8002;

const productsRouter = require("./routers/productsRouter")
app.use("/products", productsRouter)//כל בקשה שתגיע ל- /products 
//אוטומטית נעביר אותה לראוט המתאים


//app.listen(port, () => {
    //console.log(`Server is running at http://127.0.0.1:${port}`);//הקשבה לפורט
//});
app.listen(port);