import mongoose from "mongoose";

export const connectDB = async() => {
    await mongoose.connect('mongodb+srv://tyagipratham007:scxDHm45rzGYzztF@cluster0.fqlqzxo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>{})
}