import mongoose from "mongoose"
import {DB_name} from "../constants.js"

const connectDB = async ()=>{
 try {
    const connectionResponse = await mongoose.connect
    (`${process.env.MONGO_URI}/${DB_name}`)
    console.log(`\nMONGODB connect!! DB Host:
         ${connectionResponse.connection.host} `);
    
    
 } catch (error) {
    console.log("MONGO DB conection error",error);
    process.exit(1);
    
 }
}
export default connectDB