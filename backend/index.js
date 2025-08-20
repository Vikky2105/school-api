const express = require("express");
const app = express();
const dotenv = require("dotenv");
const schoolRoutes = require("./src/Routes/schoolRoutes.js");
require("./src/Models/db.js");
require("./src/Models/table.js");


dotenv.config();
app.use(express.json());



app.use("/school-management",schoolRoutes);


app.listen(process.env.PORT,()=>{
    console.log("Server is running on port:",process.env.PORT);
})