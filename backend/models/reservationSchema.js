import mongoose from "mongoose"

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: [3, "First name must contain 3 characters"],
        maxLength: [15, "First name cannot exceed 15 characters"]
    },

    lastName : {
         type: String,
        required: true,
        minLength: [3, "Last name must contain 3 characters"],
        maxLength: [15, "Last name cannot exceed 15 characters"]
    },

    email: {
        type: String,
        required: true
    },

    phone: {
         type: String,
        required: true,
        minLength: [10, "This number must contain only 10 number"],
        maxLength: [10, "This number must contain only 10 number"]
    },

    time:{
        type: String,
        required: true,
    },

    date: {
          type: String,
        required: true,
    },
 });

 const Reserve = mongoose.model("Reserve",reservationSchema)
export default Reserve ;
