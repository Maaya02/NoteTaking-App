// create a function where you can connect to the db
import mongoose from 'mongoose';
export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.db_connection)
        console.log("DB connected successfully")
    }catch(error){
            console.error("error connecting to mongodb", error);
    }
}