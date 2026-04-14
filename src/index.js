import express from "express";
import { connectDB } from "./Db/connection.js";
import { AuthRouter,UserRouter} from "./Modules/index.js";
//import {encryption} from "./common/utilities/encryption.js"
const app = express();
const port = 3000;
connectDB();
app.use(express.json());
app.use("/auth",AuthRouter)
app.use("/user",UserRouter)
 app.use((error,req,res,next)=>{
    return res
    .status(error.cause || 500)
    .json ({message:error.message,stack:error.stack,success:false})
  });
  app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
