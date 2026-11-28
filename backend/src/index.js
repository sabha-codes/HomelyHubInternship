import express from "express";  // we have imported our library . express builds the server
import dotenv from "dotenv";//it reads .env files which gives secrets of our backend
import cors from "cors"; // decides who is allowed to call the backend
import cookieParser from "cookie-parser"; // reads the cookies that the browser sends
import {router} from "./routes/userRoutes.js";
import {propertyRouter} from "./routes/propertyRouter.js";
import { bookingRouter } from "./routes/bookingRouter.js";
import { tripRouter } from "./routes/tripRouter.js";

import connectDB from "./utils/db.js";
dotenv.config()

const app = express(); //we are creating an application. so app means its an application
//express.json -- it understands the json bodies
app.use(express.json({limit:"100mb"})) // default express stores data in 100kb so we gave limit to 100mb

//urlencoded -- for just a simple form when it is submitted
app.use(express.urlencoded({limit:"100mb", extended: true}))

//cookieParser -- splits cookie text into a clean object
app.use(cookieParser())

app.use(cors({
  origin:process.env.ORIGIN_ACCESS_URL,
  credentials:true
}))

const PORT = process.env.PORT;   // this is the port number in which our backend will be running

//one test route
app.get("/",(req,res) =>{
  res.send("HomelyHub server is running")
}) // we use this when we want something from the server

app.use("/api/v1/rent/user",router);
app.use("/api/v1/rent/listing",propertyRouter)
app.use("/api/v1/rent/user/booking", bookingRouter)
app.use("/api/v1/rent/trip", tripRouter)

connectDB();


app.listen(PORT,() =>{ // app.listen means your appln is listening on that port number , your server will listen
console.log(`App is running on port no: ${PORT}`);

});

