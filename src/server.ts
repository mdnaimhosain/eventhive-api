
import app from "./app";
import { env } from "./config/env";
import pool from "./config/db";


const connectDB = async()=>{
  try {
    await pool.query("SELECT NOW()");
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log("Database Connection Failed:", error);
  }
}
app.listen(env.PORT,()=>{
    console.log(`Server Is Running SuccessFully on Port:${env.PORT}`)
})

connectDB();