
import connectDB from "./db/index.js";
import dotenv from "dotenv"


dotenv.config({
    path:'./env'
})
connectDB()
.then(()=>{
    app.listen(process.env.PORT||8000,()=>{
        console.log(`server is running at the port:${process.env.PORT}`);
        
    })
})
.catch((err)=>{
    console.log("MONGO DB connection fail:",err);
    
})