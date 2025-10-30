import Reserve from "../models/reservationSchema.js"
 export const newReservation = async(req,res)=>{
 const { firstName, lastName, email, phone, date, time } = req.body;
    if (!firstName || !lastName || !email || !phone || !time || !date) {
        return res.status(500).json({message:"pls fill all required fields "})
    }
    try {
        const newReserve = new Reserve({
            firstName,
            lastName,
            email,
            phone,
            date,
            time
        })
        newReserve.save();
        res.status(201).json({
            success: true,
            message: "Reservation created successfully",
            reservation :newReserve
        });
    } catch (error) {
        res.status(500).json(error.message)
    }
}
 
