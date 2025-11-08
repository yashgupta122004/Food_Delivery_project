import mongoose from 'mongoose';

export const connectDB=async()=>{
    await mongoose.connect('MONGOBD_CONNECTION_KEY').then(()=>console.log("DB connected"));
}