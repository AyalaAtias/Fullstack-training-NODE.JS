const studentRouter = require ('./routers/studentRouter')
const gradeRouter = require ('./routers/gradeRouter')
const express = require('express');
const connectDB = require('./config/connectToDB')
const PORT= 8080

const app = express()
app.use("/student",studentRouter)
app.use("/grade",gradeRouter)
connectDB();


app.listen(PORT, () => {
  console.log(`app is up and running at port :${PORT}`);
});


