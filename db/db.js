const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
function connectToDb(){

 mongoose.connect(process.env.DB_CONNECT
 ).then(() => {
     console.log('Connected to DB');
 }).catch(err => console.log('Error connecting to DB:', err));
}
module.exports = connectToDb;
// const mongoose = require('mongoose')
// //import { DB_NAME } from "../constants.js";

// const DB_NAME = "uber"
// const connectToDb = async () => {
//     try {
//         const connectionInstance = await mongoose.connect(`${process.env.DB_CONNECT}/${DB_NAME}`)
//         console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`);
//     } catch (error) {
//         console.log("MONGODB connection FAILED ", error);
//         process.exit(1)
//     }
// }

// module.exports = connectToDb;