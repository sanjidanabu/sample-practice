import app from "./app"
import { pool } from "./config/db";
import config from "./config/env";
import { schemaDatabase } from "./config/schemaDb";


const startServer = async ()=>{
     
    try {
        const time = await pool.query("SELECT NOW()")
        console.log("Database connected successfully on: ", time.rows[0].now);

        schemaDatabase();

       app.listen(config.port, ()=>{
    console.log(`Server Listening on PORT: ${config.port}`)
});  
    } catch (error) {
       console.error("Failed to connect server", error); 
    }

};

startServer();