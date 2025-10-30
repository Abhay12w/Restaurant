// import mongoose from 'mongoose';
import express from 'express'
import { newReservation} from '../controller/controller.js';
const userRouter = express.Router();
userRouter.post('/send',newReservation);

export default userRouter;