import mongoose from 'mongoose'
export const dbConnect = async(req,res) => {
    try{
        await mongoose.connect("mongodb+srv://abhaykoundal52_db_user:abhay@cluster0.yhgdfsc.mongodb.net/Reservation?retryWrites=true&w=majority&appName=Cluster0")
    }catch(err){
        console.log(err.message)
    }
}
// abhaykoundal52_db_user
// abhay