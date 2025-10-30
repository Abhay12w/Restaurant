import express from 'express';
const PORT = 5000
// import dotenv from "dotenv";
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors());
// dotenv.config();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));


import { dbConnect } from '../backend/database/dbConnect.js'

import userRouter from './routes/reservationRoute.js'
app.use('/reservation',userRouter)

dbConnect().then(()=>{
    console.log("db connected successsfully")
}).catch((error)=>{
    console.error(error.message)
})
app.listen(PORT,()=>{
    console.log(`server is running on PORT ${PORT}`)
})

