import app from "./app"
import config from "./config/env";


const startServer = ()=>{
     
    try {
       app.listen(config.port, ()=>{
    console.log(`Server Listening on PORT: ${config.port}`)
});  
    } catch (error) {
       console.error("Failed to connect server", error); 
    }

};

startServer();