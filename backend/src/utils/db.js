import mongoose from "mongoose";


const connectDB = async() => {
  try{

    await mongoose.connect(process.env.MONGO_URI);
    console.log('mongodb connected');
    

  }catch(error){
 console.error("mongodb connection failed",error);
 process.exit(1); // if any error occurs in try , it will immediately close your appln after throwing the error msg .  process.exit(1); --- means program ended with error.  process.exit(0);---means program ended successfully
  }
}
export default connectDB;