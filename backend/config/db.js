// import mongoose from "mongoose";

// const connectDB = async () => {
//     try {
//         const isConnect = await mongoose.connect(process.env.MONGO_URI).then(() => { console.log("MongoDb connected") }
//         )
//     } catch (error) {
//         console.log("error occuered while connecting to db", error)
//     }
// }
// export default connectDB;

import pkg from "pg";
const { Pool } = pkg

const pool = new Pool({
    connectionString: process.env.pg_db,
    ssl: { rejectUnauthorized: false }
})

export default pool