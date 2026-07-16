const app=require("./src/app")
const connectTodb = require("./src/config/database")
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
require("dotenv").config();






connectTodb();
app.listen(3000,(req,res)=>{
    console.log("server is running on port 3000")
})