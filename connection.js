import mongoose from "mongoose";

export default async function connection(){
    const db = await mongoose.connect('mongodb+srv://dilshad2005786_db_user:6Xou2yEqocypvL8X@cluster0.7wursji.mongodb.net/');
    console.log("Database connected");
    return db;
    
}