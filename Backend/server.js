require("dotenv").config()
const app = require("./src/app");
const connectToDB = require("./src/config/database");

connectToDB()

app.listen('https://interview-ai-chwn.onrender.com',()=>{
    console.log("surver is running on port 3000");
})
