import mongoose from "mongoose";


const ConnectDb =async()=>{
    try{
      await mongoose.connect(process.env.MONGO_URI);
      console.log("mogoose connected")
    }catch(error){
        console.log("error in mogoose-->",error)
    }
}

export default ConnectDb;