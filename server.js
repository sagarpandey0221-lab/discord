import "dotenv/config";
import app from "./src/app.js";
import ConnectDb from "./src/config/db.js";

ConnectDb();


const port = process.env.SERVER_PORT||4000;

app.listen(port,()=>{
console.log(`server is running on the port ${port}`)
});