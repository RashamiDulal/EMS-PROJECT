import mongoose from "mongoose";

const connectTodatabase=async()=>{
    try{
        await mongoose.connect()
    }catch(error){
        console.log(error)
    }    
    
}